#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Export the approved monthly-topic draft as a small static review preview."""
from pathlib import Path
import argparse
import hashlib
import html
import json
import re
import shutil
import markdown


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()
    root = Path(__file__).resolve().parent.parent
    manifest = json.loads((root / "manifest.json").read_text(encoding="utf-8"))
    source = root / manifest["article_file"]
    text = source.read_text(encoding="utf-8")
    heading, body = text.split("\n", 1)
    title = heading.removeprefix("# ")
    rendered = markdown.markdown(body, extensions=["tables"])
    rendered = rendered.replace("<table>", '<div class="table-wrap" role="region" aria-label="국가별 방한객 비교표" tabindex="0"><table>')
    rendered = rendered.replace("</table>", "</table></div>")
    rendered = re.sub(r'<a href="(https://[^"]+)"', r'<a href="\1" target="_blank" rel="noopener noreferrer"', rendered)
    safe_title = html.escape(title)
    style = """
    :root{color-scheme:light;--ink:#20202b;--muted:#656372;--brand:#6036bd;--line:#e6e2ed}
    *{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#f6f5f8;color:var(--ink);font-family:-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Noto Sans KR',sans-serif;-webkit-font-smoothing:antialiased}
    a{color:var(--brand);text-underline-offset:4px}a:focus-visible{outline:3px solid #ad8ff0;outline-offset:4px}
    .shell{max-width:940px;margin:auto;padding:24px 24px calc(115px + env(safe-area-inset-bottom))}
    .topline{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:4px 0 23px}
    .brand{font-size:22px;font-weight:850;letter-spacing:-.7px;color:#3e256b;text-decoration:none;min-height:44px;display:inline-flex;align-items:center}
    .badge{font-size:13px;line-height:1.4;color:#624a80;background:#eee8f7;padding:7px 11px;border-radius:99px;white-space:nowrap}
    .paper{background:#fff;border:1px solid var(--line);border-radius:18px;padding:48px 64px;box-shadow:0 12px 42px #30204306}
    .eyebrow{font-size:13px;font-weight:750;letter-spacing:.05em;color:var(--brand);margin:0 0 15px}
    h1{font-size:34px;line-height:1.48;letter-spacing:-1.1px;word-break:keep-all;margin:0 0 22px}
    .byline{color:var(--muted);font-size:13px;line-height:1.8;margin:0;padding-bottom:25px;border-bottom:1px solid var(--line)}
    .article-body{font-size:17px;line-height:1.95;letter-spacing:-.2px;overflow-wrap:anywhere}
    .article-body p{margin:23px 0}.article-body h2{font-size:23px;line-height:1.55;letter-spacing:-.6px;margin:43px 0 18px;word-break:keep-all}
    .article-body strong{font-weight:750}.article-body hr{border:0;border-top:1px solid var(--line);margin:38px 0}
    .article-figure{margin:32px 0;scroll-margin-top:24px}.article-figure img{display:block;width:100%;height:auto;border:1px solid var(--line);border-radius:10px}.article-figure figcaption{font-size:13px;line-height:1.75;letter-spacing:0;color:var(--muted);margin:11px 0 0}.article-figure a{padding:0;min-height:0;display:block}.article-figure figcaption a{display:inline;min-height:0}.article-figure .visual-label{display:inline-block;font-size:12px;font-weight:650;line-height:1.5;padding:4px 9px;border-radius:6px;background:#eee8f7;color:#624a80;margin:0 7px 3px 0}
    .article-body ul{padding-left:21px;font-size:14px;color:var(--muted);line-height:1.8}.article-body li{margin:10px 0}
    .article-body a{display:inline-block;min-height:44px;padding:7px 0;overflow-wrap:anywhere}
    .table-wrap{overflow:auto;margin:25px 0;border:1px solid var(--line);border-radius:10px;overscroll-behavior-x:contain}
    table{width:100%;min-width:550px;border-collapse:collapse;font-size:14px;line-height:1.6;font-variant-numeric:tabular-nums}
    th,td{padding:13px 12px;border-bottom:1px solid var(--line);white-space:nowrap}th{background:#f4f0fa;font-weight:700}tr:last-child td{border-bottom:0}th:first-child,td:first-child{text-align:left}tbody tr:nth-child(3){background:#faf7ff}
    .dock{position:fixed;z-index:20;left:0;right:0;bottom:0;border-top:1px solid #ddd5e9;background:#fffffff5;backdrop-filter:blur(12px);padding:10px 20px calc(10px + env(safe-area-inset-bottom))}
    .dock-inner{max-width:700px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:10px}.dock a{display:flex;align-items:center;justify-content:center;text-decoration:none;min-height:46px;border:1px solid #ddd3ec;border-radius:9px;font-size:15px;font-weight:650;color:#513478}.dock a:last-child{background:#6036bd;color:#fff;border-color:#6036bd}
    .intro{font-size:17px;line-height:1.9;color:var(--muted);max-width:640px}.list-title{font-size:30px;margin-top:25px}.draft-card{margin-top:30px;padding:27px;border:1px solid var(--line);border-radius:14px;background:#fff}.draft-card h2{font-size:23px;line-height:1.6;word-break:keep-all;margin:10px 0 14px}.meta{color:var(--muted);font-size:13px;line-height:1.9}.open-draft{display:inline-flex;align-items:center;justify-content:center;margin-top:14px;min-height:46px;padding:0 21px;border-radius:8px;background:var(--brand);color:#fff;text-decoration:none;font-weight:650}
    @media(max-width:600px){.shell{padding:14px 12px calc(110px + env(safe-area-inset-bottom))}.topline{padding:0 5px 13px}.brand{font-size:20px}.badge{font-size:12px}.paper{padding:29px 20px;border-radius:13px}h1{font-size:27px;line-height:1.5;letter-spacing:-.8px}.article-body{font-size:16px;line-height:1.95}.article-body h2{font-size:21px;margin-top:35px}.byline{font-size:12px}.eyebrow{font-size:12px}.dock{padding-left:12px;padding-right:12px}.dock a{font-size:14px}.draft-card{padding:22px}.list-title{font-size:27px}.draft-card h2{font-size:22px}}
    @media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
    """
    def page(page_title, main, dock="", script=""):
        return f'''<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex,nofollow"><title>{html.escape(page_title)}</title><style>{style}</style></head><body><div class="shell"><header class="topline"><a class="brand" href="index.html">BlinkAd</a><span class="badge">검토용 초안 · 미발행</span></header>{main}</div>{dock}{script}</body></html>'''
    index = page("블링크애드 월간 트렌드 원고 검토", f'''<main><p class="eyebrow">블링크애드 원고 검토</p><h1 class="list-title">외국인 관광객 마케팅 트렌드</h1><p class="intro">2026년 10월 공식 통계를 바탕으로 작성한 초안입니다. 일본인 방한객 증가와 주요 시장 비교, 매장에서 살펴볼 준비 사항을 담았습니다.</p><section class="draft-card" id="october-2026"><p class="meta">통계 기준 2026년 10월 · 공표 2026년 11월 25일</p><h2>{safe_title}</h2><p class="meta">오픈애즈용 초안 · 작성 2026년 11월 30일</p><a class="open-draft" id="open-draft" href="article.html">초안 읽기</a></section></main>''')
    dock = '''<nav class="dock" aria-label="원고 검토 이동"><div class="dock-inner"><a id="back-link" href="index.html#october-2026">뒤로가기</a><a id="list-link" href="index.html#october-2026">전체 원고</a></div></nav>'''
    script = '''<script>document.getElementById('back-link').addEventListener('click',function(event){try{var ref=new URL(document.referrer);var base=new URL('.',location.href).pathname;if(ref.origin===location.origin&&ref.pathname.startsWith(base)&&ref.href!==location.href&&history.length>1){event.preventDefault();history.back();}}catch(ignore){}});</script>'''
    article = page(title + " | 블링크애드 초안", f'''<main><article class="paper"><header><p class="eyebrow">2026년 10월 시장 동향</p><h1>{safe_title}</h1><p class="byline">블링크애드 · 오픈애즈용 초안<br>통계 기준 2026년 10월 · 자료 확인 2026년 11월 30일</p></header><div class="article-body" id="article-body">{rendered}</div></article></main>''', dock, script)
    args.output.mkdir(parents=True, exist_ok=True)
    (args.output / "index.html").write_text(index, encoding="utf-8")
    (args.output / "article.html").write_text(article, encoding="utf-8")
    asset_names = re.findall(r'<img[^>]+src="assets/([^"/]+)"', text)
    if asset_names:
        (args.output / "assets").mkdir(exist_ok=True)
        for name in asset_names:
            shutil.copyfile(root / "assets" / name, args.output / "assets" / name)
    print(json.dumps({"output": str(args.output), "source": source.name, "title": title, "markdown_sha256": hashlib.sha256(text.encode()).hexdigest(), "files": ["index.html", "article.html"] + ["assets/" + name for name in asset_names]}, ensure_ascii=False))


if __name__ == "__main__":
    main()
