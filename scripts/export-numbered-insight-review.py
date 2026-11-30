"""Share only the numbered article renders and their public assets."""
import argparse
import hashlib
import json
import re
from html import escape
from pathlib import Path
from urllib.parse import urljoin, urlsplit
from urllib.request import urlopen

from bs4 import BeautifulSoup


INDEX = '/insight-review/'
SLUG_04 = 'homepage-seo-new-customer-keywords'
EARLIER = {
    '01': 'hospital-website-content-structure',
    '02': 'geo-marketing-brand-description',
    '03': 'how-foreign-tourists-find-and-visit-korean-cafes',
}
LANGUAGES = {'ko': '한국어', 'en': 'English', 'ja': '日本語', 'zh': '简体中文'}
ORIGIN = 'https://www.blinkad.kr'
STYLES = """
html,body{margin:0;background:#000;color:#fff}.review-top{position:sticky;top:0;z-index:70;
padding:8px 20px;background:#101114;border-bottom:1px solid #ffffff26}
.review-top-inner{max-width:920px;margin:auto;display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.review-languages{display:flex;flex-wrap:wrap;gap:4px}.review-top a,.review-bottom a,.review-index a{
display:inline-flex;align-items:center;min-height:44px;padding:0 11px;border-radius:7px;color:#e6eaf0}
.review-top a[aria-current=page]{background:#203662;color:white}.review-top a:focus-visible,
.review-bottom a:focus-visible,.review-index a:focus-visible{outline:2px solid #75b5ff}
.review-bottom{position:fixed;z-index:80;bottom:0;left:0;right:0;display:flex;justify-content:center;
gap:8px;padding:7px 10px calc(7px + env(safe-area-inset-bottom));background:#101114f5;border-top:1px solid #ffffff26}
.review-bottom a{border:1px solid #ffffff26;font-size:14px}.review-body{padding-bottom:calc(72px + env(safe-area-inset-bottom))}
.review-body article{padding-top:34px}.review-index{max-width:800px;margin:auto;padding:32px 20px}
.review-index h1{font-size:28px;font-weight:700;margin:0 0 22px}.review-index ol{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.review-index li{padding:16px;border:1px solid #ffffff26;border-radius:12px}.review-index h2{font-weight:650}
.review-index h2 a{padding-left:0}.review-index p{margin:7px 0;color:#b7bec9;font-size:14px}
.review-index .review-languages a{border:1px solid #ffffff26}.review-main article [id$="-demo"]{scroll-margin-top:115px}
.review-main article table{overflow-wrap:anywhere}
.review-main #maps-keyword-demo [hidden]{display:none}
.review-main #maps-keyword-demo video:not([hidden]){display:block}
html[lang="zh-Hans"] .review-main .keep-all{word-break:normal;overflow-wrap:anywhere}
@media(max-width:500px){.review-top{padding:5px 12px}.review-top-inner{gap:4px}.review-top strong{font-size:14px}
.review-top a{padding:0 7px;font-size:13px}.review-top .review-languages{gap:0}.review-bottom a{padding:0 9px;font-size:12px}}
"""
SCRIPT = """
const back = document.querySelector('#review-back');
back?.addEventListener('click', event => {
  if (!document.referrer || history.length < 2) return;
  const referrer = new URL(document.referrer);
  if (referrer.origin === location.origin && referrer.pathname.startsWith('/insight-review/')) {
    event.preventDefault();
    history.back();
  }
});
const maps = document.querySelector('#maps-keyword-demo');
if (maps) {
  const video = maps.querySelector('video');
  const gif = maps.querySelector('img');
  const button = maps.querySelector('button[data-gif-src]');
  const pause = maps.querySelector('button[data-maps-pause]');
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let playing = !preference.matches;
  const updateGif = () => {
    gif.src = playing ? button.dataset.gifSrc : video.getAttribute('poster');
    pause.textContent = playing ? pause.dataset.pauseLabel : pause.dataset.resumeLabel;
  };
  button.addEventListener('click', () => {
    video.pause();
    const showVideo = video.hidden;
    video.classList.toggle('hidden', !showVideo);
    video.hidden = !showVideo;
    gif.hidden = showVideo;
    pause.hidden = showVideo;
    button.textContent = showVideo ? button.dataset.gifLabel : button.dataset.videoLabel;
  });
  pause.addEventListener('click', () => {
    playing = !playing;
    updateGif();
  });
  preference.addEventListener('change', () => {
    playing = !preference.matches;
    updateGif();
  });
  if (!playing) updateGif();
}
for (const button of document.querySelectorAll('[data-review-animation]')) {
  const image = button.closest('figure').querySelector('img');
  const poster = image.getAttribute('src');
  const originalLabel = button.getAttribute('aria-label');
  let playing = false;
  const stop = () => {
    playing = false;
    image.src = poster;
    button.textContent = '움직임 재생';
    button.setAttribute('aria-label', originalLabel);
  };
  button.addEventListener('click', () => {
    if (playing) { stop(); return; }
    playing = true;
    image.src = button.dataset.reviewAnimation;
    button.textContent = '움직임 멈추기';
    button.setAttribute('aria-label', '움직임 멈추기');
  });
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', event => {
    if (event.matches) stop();
  });
}
"""


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--local', default='http://127.0.0.1:18972')
    parser.add_argument('--share', type=Path, required=True)
    parser.add_argument('--evidence', type=Path, required=True)
    args = parser.parse_args()
    public = args.share / 'public'
    repo = Path(__file__).resolve().parents[1]
    allowed = set()
    assets = {}

    def fetch(url):
        with urlopen(url, timeout=120) as response:
            return response.read()

    def write_page(route, html):
        target = public / route.lstrip('/') / 'index.html'
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(html, encoding='utf-8')
        allowed.update((route, route.rstrip('/'), route + 'index.html'))

    def asset(source):
        path = urlsplit(source).path
        if path in assets:
            return assets[path]
        if path.startswith('/media/insights/'):
            data = (repo / 'public' / path.lstrip('/')).read_bytes()
            route = INDEX + 'assets/' + Path(path).name
        elif path.startswith('/_next/static/'):
            data = fetch(urljoin(args.local, source))
            if Path(path).suffix == '.css':
                css = data.decode()
                for url in set(re.findall(r'url\([\'"]?(/_next/static/[^)\'"]+)', css)):
                    css = css.replace(url, asset(url))
                data = css.encode()
            route = INDEX + 'assets/' + hashlib.sha256(data).hexdigest()[:16] + Path(path).suffix
        else:
            raise ValueError(source)
        target = public / route.lstrip('/')
        target.parent.mkdir(parents=True, exist_ok=True)
        if not target.exists() or target.read_bytes() != data:
            target.write_bytes(data)
        assets[path] = route
        allowed.add(route)
        return route

    def languages(selected=None):
        return '<nav class="review-languages" aria-label="4번 글 언어">' + ''.join(
            f'<a href="{INDEX}04/{lang}/" hreflang="{lang}"'
            + (' aria-current="page"' if lang == selected else '')
            + f'>{name}</a>'
            for lang, name in LANGUAGES.items()
        ) + '</nav>'

    sources = {f'/blog/{slug}': f'{INDEX}{number}/' for number, slug in EARLIER.items()}
    for lang in LANGUAGES:
        prefix = '' if lang == 'ko' else '/' + lang
        sources[f'{prefix}/blog/{SLUG_04}'] = f'{INDEX}04/{lang}/'
    titles = {}
    evidence = []
    first_styles = ''

    for source, route in sources.items():
        soup = BeautifulSoup(fetch(args.local + source), 'html.parser')
        article = soup.find('article')
        assert article and article.h1, source
        titles[route] = article.h1.get_text(' ', strip=True)
        css = ''.join(f'<link rel="stylesheet" href="{asset(link["href"])}">'
                      for link in soup.select('link[rel=stylesheet]'))
        first_styles = first_styles or css
        original = article.get_text(' ', strip=True)
        for tag in article.select('script, noscript, iframe, form'):
            tag.decompose()
        for tag in article.select('a[href]'):
            href = urlsplit(tag['href'])
            if not href.scheme or href.netloc == 'www.blinkad.kr':
                path = href.path.rstrip('/')
                if path in sources:
                    tag['href'] = sources[path]
                elif path in ['/blog', '/en/blog', '/ja/blog', '/zh/blog']:
                    tag['href'] = INDEX
                elif tag['href'].startswith('/'):
                    tag['href'] = ORIGIN + tag['href']
        for tag in article.select('img, video'):
            for attr in ['src', 'poster']:
                value = tag.get(attr, '')
                if value.startswith('/media/insights/'):
                    tag[attr] = asset(value)
                elif value.startswith('/') and not value.startswith('//'):
                    tag[attr] = ORIGIN + value
            tag.attrs.pop('srcset', None)
        for tag in article.select('[data-gif-src]'):
            tag['data-gif-src'] = asset(tag['data-gif-src'])
        for figure in article.select('figure'):
            if figure.get('id') == 'maps-keyword-demo':
                continue
            button = figure.find('button')
            img = figure.find('img')
            if button and img and img['src'].startswith(INDEX + 'assets/'):
                name = Path(img['src']).with_suffix('.gif').name
                button['data-review-animation'] = asset('/media/insights/' + name)
        assert article.get_text(' ', strip=True) == original, source
        number = route.split('/')[2]
        lang = route.split('/')[3] if number == '04' else 'ko'
        figure = article.select_one('#maps-keyword-demo')
        if number == '04':
            assert figure and figure['data-language'] == lang
            query = figure.video['aria-label']
            previous = figure.find_previous_sibling().find_all('p')[-1]
            assert query in previous.get_text(), (lang, query)
            toggle = figure.select_one('[data-gif-src]')
            assert figure.video.has_attr('hidden') and figure.img['src'] == toggle['data-gif-src']
            assert not figure.img.has_attr('hidden')
            for url in [figure.video['src'], figure.video['poster'], figure.img['src']]:
                assert f'-{lang}' in url, url
        target = '#maps-keyword-demo' if number == '04' else {
            '01': '#clinic-navigation-demo', '02': '#geo-install-training-demo', '03': '#cafe-traveler-demo',
        }[number]
        assert article.select_one(target), source
        page = (
            f'<!doctype html><html lang="{soup.html["lang"]}"><head><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
            '<meta name="robots" content="noindex,nofollow">'
            f'<title>{escape(titles[route])} | BlinkAd 검토</title>{css}<style>{STYLES}</style></head>'
            '<body class="review-body"><header class="review-top"><div class="review-top-inner">'
            f'<strong>{number}번 본문 검토</strong>'
            + (languages(lang) if number == '04' else '')
            + '</div></header><main class="review-main">'
            + str(article)
            + f'</main><nav class="review-bottom" aria-label="검토 이동">'
            f'<a id="review-back" href="{INDEX}">← 뒤로가기</a><a href="{INDEX}">전체 글</a>'
            f'<a href="{target}">영상 위치</a></nav><script>{SCRIPT}</script></body></html>'
        )
        write_page(route, page)
        evidence.append({'source': source, 'review': route, 'language': lang, 'article_text_preserved': True})

    cards = []
    for number, slug in EARLIER.items():
        route = sources[f'/blog/{slug}']
        cards.append(f'<li><h2><a href="{route}">{number} · {escape(titles[route])}</a></h2>'
                     '<p>공식 반영본</p></li>')
    route = f'{INDEX}04/ko/'
    cards.append(f'<li><h2><a href="{route}">04 · {escape(titles[route])}</a></h2>'
                 f'<p>영상이 들어간 본문 검토본</p>{languages()}</li>')
    write_page(INDEX, (
        '<!doctype html><html lang="ko"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
        '<meta name="robots" content="noindex,nofollow"><title>BlinkAd 인사이트 검토 목록</title>'
        f'{first_styles}<style>{STYLES}</style></head><body><main class="review-index">'
        '<h1>인사이트 본문 검토</h1><ol>' + ''.join(cards) + '</ol></main></body></html>'
    ))
    manifest = args.share / 'allowed-paths.json'
    existing = set(json.loads(manifest.read_text()))
    temporary = manifest.with_suffix('.tmp')
    temporary.write_text(json.dumps(sorted(existing | allowed), indent=2) + '\n')
    temporary.replace(manifest)
    args.evidence.write_text(json.dumps(evidence, ensure_ascii=False, indent=2) + '\n')
    print(f'Exported {len(evidence)} article versions and the numbered index.')


if __name__ == '__main__':
    main()
