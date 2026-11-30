from pathlib import Path
import hashlib,json,subprocess,sys
from bs4 import BeautifulSoup

source=sys.argv[1]
out=Path(sys.argv[2]);out.mkdir(parents=True,exist_ok=True)
root=Path('/Users/mcbookpro/Documents/Claude Code/worktrees/blinkad-cafe-traveler-release-20261130')
http=source.startswith('https://')
def fetch(url):return subprocess.check_output(['/usr/bin/curl','-fsSL',url])
html=fetch(source) if http else Path(source).read_bytes()
soup=BeautifulSoup(html,'html.parser');before=BeautifulSoup(Path('/tmp/blinkad-cafe-before-release-20261130.html').read_bytes(),'html.parser')
a=soup.find('article');f=a.select('#cafe-traveler-demo')
assert len(f)==1 and len(a.find_all('figure'))==1
f=f[0]
assert f.find_previous_sibling().find_all('p')[-1].get_text().startswith('여행 전에는 검색, 소셜 콘텐츠와 여행 정보를 통해 후보를 발견하고')
assert f.find_next_sibling().find('p').get_text().startswith('Google의 지역 검색 공식 안내')
assert f.img['width']=='768' and f.img['height']=='432'
assert f.find('button') and 'AI로 만든 예시 장면입니다.' in f.get_text()
f.decompose()
assert a.get_text(' ',strip=True)==before.find('article').get_text(' ',strip=True)
assert soup.title.get_text()==before.title.get_text()
assert soup.find('link',rel='canonical')['href']==before.find('link',rel='canonical')['href']
assets={}
for name in ['cafe-traveler-front.gif','cafe-traveler-front.jpg']:
    local=(root/'public/media/insights'/name).read_bytes()
    data=fetch('https://www.blinkad.kr/media/insights/'+name) if http else local
    assert local==data
    assets[name]={'bytes':len(data),'sha256':hashlib.sha256(data).hexdigest()}
assert assets['cafe-traveler-front.gif']['sha256']=='81e1b7a99362f493a6a70cf7fbd4a291ef287e33ad918831e8c7b5e7b3853c76'
result={'source':source,'figure_count':1,'position_after_first_h2_first_paragraph':True,'next_paragraph_preserved':True,'article_text_equal':True,'title_equal':True,'canonical_equal':True,'assets':assets,'asset_http_bytes_equal':http}
(out/'verification.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(result,ensure_ascii=False))
