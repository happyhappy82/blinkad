"""Export the actual local article render to the existing limited review server."""
from pathlib import Path
from urllib.parse import urljoin
import hashlib, json, re, subprocess
from bs4 import BeautifulSoup

ROOT=Path(__file__).resolve().parents[1]
SHARE=Path('/Users/mcbookpro/.local/share/blinkad/previews/cafe-traveler-20261130')
PUBLIC=SHARE/'public'
SLUG='how-foreign-tourists-find-and-visit-korean-cafes'
PATH='/blog/'+SLUG+'/'
LOCAL='http://127.0.0.1:18959'
EVIDENCE=ROOT/'docs/research/cafe-traveler-body-20261130'
EVIDENCE.mkdir(parents=True,exist_ok=True)
def fetch(url):return subprocess.check_output(['/usr/bin/curl','-fsSL',url])
source=fetch(LOCAL+PATH)
(EVIDENCE/'local-source.html').write_bytes(source)
soup=BeautifulSoup(source,'html.parser')
article=soup.find('article');figure=article.select_one('#cafe-traveler-demo')
assert figure and len(article.find_all('figure'))==1
anchor=figure.find_previous_sibling().find_all('p')[-1]
assert anchor.get_text().startswith('여행 전에는 검색, 소셜 콘텐츠와 여행 정보를 통해 후보를 발견하고')
original_article=article.get_text(' ',strip=True)
raw_copy=BeautifulSoup(str(article),'html.parser');raw_copy.select_one('#cafe-traveler-demo').decompose()
original_without_figure=raw_copy.get_text(' ',strip=True)
for tag in soup.select('script,noscript,iframe,form,style[data-next-hide-fouc]'):tag.decompose()
for link in soup.find_all('link'):
    if any(x in link.get('rel',[]) for x in ['preload','modulepreload','preconnect','dns-prefetch']):link.decompose()
for n in soup.find_all('nav'):n.decompose()
for a in soup.find_all('a',href=True):
    h=a['href']
    if h.rstrip('/')=='/blog':a['href']='/blog/'
    elif h.startswith('/') and not h.startswith('//'):a['href']='https://www.blinkad.kr'+h
for img in soup.find_all('img'):
    if img.find_parent('figure',id='cafe-traveler-demo'):img['src']='/cafe-traveler-front.jpg'
    elif img.get('src','').startswith('/'):img['src']='https://www.blinkad.kr'+img['src']
    img.attrs.pop('srcset',None)
assets=PUBLIC/'assets';assets.mkdir(exist_ok=True)
def local_asset(path):
    data=fetch(urljoin(LOCAL,path));suffix=Path(path.split('?')[0]).suffix
    name='cafe-'+hashlib.sha256(data).hexdigest()[:16]+suffix
    (assets/name).write_bytes(data);return '/assets/'+name
for link in soup.find_all('link',rel='stylesheet'):
    css=fetch(urljoin(LOCAL,link['href'])).decode()
    for url in set(re.findall(r'url\([\'\"]?(/_next/static/[^)\'\"]+)',css)):
        css=css.replace(url,local_asset(url))
    name='cafe-'+hashlib.sha256(css.encode()).hexdigest()[:16]+'.css'
    (assets/name).write_text(css);link['href']='/assets/'+name
for link in soup.find_all('link',rel='icon'):link.decompose()
for meta in soup.find_all('meta',attrs={'name':'robots'}):meta.decompose()
meta=soup.new_tag('meta',attrs={'name':'robots','content':'noindex,nofollow'});soup.head.append(meta)
soup.title.string='본문 검토 | '+soup.title.get_text()
style=soup.new_tag('style');style.string="""
body{padding-bottom:calc(100px + env(safe-area-inset-bottom))!important}.review-top{position:fixed;top:0;left:0;right:0;z-index:80;min-height:64px;display:flex;align-items:center;justify-content:space-between;padding:10px 24px;background:#000f;border-bottom:1px solid #ffffff20;color:#ddd;font-size:14px}.review-top strong{font-size:20px;color:white}.review-bottom{position:fixed;bottom:0;left:0;right:0;z-index:90;display:flex;justify-content:center;gap:8px;padding:8px 12px calc(8px + env(safe-area-inset-bottom));background:#101010f5;border-top:1px solid #ffffff25}.review-bottom a{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;border:1px solid #ffffff30;border-radius:7px;color:#eee;font-size:14px;text-decoration:none}.review-bottom a:focus-visible{outline:2px solid #5b94ff;outline-offset:3px}#cafe-traveler-demo{scroll-margin-top:100px}@media(max-width:400px){.review-bottom a{padding:0 10px;font-size:13px}.review-top{padding:10px 20px}}
""";soup.head.append(style)
top=BeautifulSoup('<header class="review-top"><strong>BlinkAd</strong><span>본문 검토</span></header>','html.parser').header;soup.body.insert(0,top)
bottom=BeautifulSoup('<nav class="review-bottom" aria-label="검토 화면 이동"><a id="review-back" href="/blog/">← 뒤로가기</a><a href="/blog/">전체 원고 / 목록</a><a href="#cafe-traveler-demo">GIF 보기</a></nav>','html.parser').nav;soup.body.append(bottom)
script=soup.new_tag('script');script.string="""
(()=>{const f=document.getElementById('cafe-traveler-demo'),i=f.querySelector('img'),b=f.querySelector('button'),pref=matchMedia('(prefers-reduced-motion: reduce)');let playing=!pref.matches;const play='<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"/></svg>',pause='<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 4v16M15 4v16"/></svg>';function render(){i.src=playing?'/cafe-traveler-front.gif':'/cafe-traveler-front.jpg';b.innerHTML=(playing?pause:play)+(playing?'움직임 멈추기':'움직임 재생');b.setAttribute('aria-label',playing?'여행자 장면 움직임 멈추기':'여행자 장면 움직임 재생')}b.addEventListener('click',()=>{playing=!playing;render()});pref.addEventListener('change',()=>{playing=!pref.matches;render()});render();document.getElementById('review-back').addEventListener('click',e=>{try{const ref=new URL(document.referrer);if(ref.origin===location.origin&&history.length>1){e.preventDefault();history.back()}}catch{}})})();
""";soup.body.append(script)
assert not soup.select('iframe,form,noscript')
assert 'googletagmanager' not in str(soup)
assert soup.find('article').get_text(' ',strip=True)==original_article
target=PUBLIC/PATH.lstrip('/');target.mkdir(parents=True,exist_ok=True)
(target/'index.html').write_text(str(soup))
index='''<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex,nofollow"><title>카페 글 본문 검토 목록</title><style>body{margin:0;padding:30px 20px;background:#080808;color:#eee;font-family:-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo",sans-serif;line-height:1.7}main{max-width:850px;margin:auto}a{color:inherit;display:inline-flex;min-height:44px;align-items:center}article{border:1px solid #444;padding:22px;border-radius:10px;margin:26px 0}h1{font-size:26px}h2{font-size:22px}</style><main><a href="/">← GIF 단독 검토</a><h1>본문 검토 목록</h1><article><h2><a href="'''+PATH+'''">외국인 관광객은 어떤 카페를 저장하고 방문할까?</a></h2><p>첫 소제목 설명 뒤에 여행자 GIF를 넣은 본문입니다.</p><a href="'''+PATH+'''">본문 보기 →</a></article></main></html>'''
(PUBLIC/'blog'/'index.html').write_text(index)
paths={'/','/index.html','/blog','/blog/',PATH,PATH.rstrip('/')}
paths.update('/'+str(p.relative_to(PUBLIC)) for p in PUBLIC.rglob('*') if p.is_file() and p.suffix in {'.html','.css','.gif','.jpg','.mp4','.woff','.woff2','.ttf','.svg'})
(SHARE/'allowed-paths.json').write_text(json.dumps(sorted(paths),indent=2)+'\n')
verify={'article_path':PATH,'figure_count':1,'position':'After first paragraph of first H2 section','article_text_preserved':True,'source_article_text_without_figure':original_without_figure,'tracking_and_runtime_removed':True,'shared_files':len(paths),'gif_sha256':hashlib.sha256((ROOT/'public/media/insights/cafe-traveler-front.gif').read_bytes()).hexdigest()}
(EVIDENCE/'export-verification.json').write_text(json.dumps(verify,ensure_ascii=False,indent=2)+'\n')
print({k:v for k,v in verify.items() if k!='source_article_text_without_figure'})
