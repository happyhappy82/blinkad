from pathlib import Path
import json, subprocess, hashlib, sys
from bs4 import BeautifulSoup

base=sys.argv[1].rstrip('/')
out=Path(sys.argv[2]);out.mkdir(parents=True,exist_ok=True)
slug='geo-marketing-brand-description'
def get(path):
    return subprocess.check_output(['/usr/bin/curl','-fsSL',base+path])
html=get('/blog/'+slug)
(out/'article.html').write_bytes(html)
soup=BeautifulSoup(html,'html.parser')
article=soup.find('article');assert article
photo=article.select('#geo-coffee-photo');gif=article.select('#geo-install-training-demo')
assert len(photo)==len(gif)==1
assert len(article.find_all('figure'))==2
assert photo[0].find_previous_sibling().find_all(['h2','p'])[-1].get_text()=='소개가 달라지면 고객이 기대하는 것도 달라집니다'
assert gif[0].find_previous_sibling().find_all(['h2','p'])[-1].get_text().startswith('설치와 교육이 강점이라면 홈페이지에서도')
assert gif[0].find_next_sibling().find('p').get_text().startswith('어떤 제품을 설치하는지')
before=BeautifulSoup(Path('/tmp/geo-live-before-20261129.html').read_bytes(),'html.parser')
for f in article.find_all('figure'):f.decompose()
assert article.get_text(' ',strip=True)==before.find('article').get_text(' ',strip=True),'Original article text changed'
assert soup.find('link',rel='canonical')['href']==before.find('link',rel='canonical')['href']
assets={}
root=Path('/tmp/blinkad-geo-media-release-20261129/public')
for name in ['geo-coffee-machine.jpg','coffee-install-training-guide.gif','coffee-install-training-guide.png']:
    path='/media/insights/'+name;data=get(path);local=(root/path.lstrip('/')).read_bytes()
    assert data==local
    assets[name]={'bytes':len(data),'sha256':hashlib.sha256(data).hexdigest()}
old=[('hospital-website-content-structure','clinic-navigation-demo'),('add-multilingual-pages-existing-hospital-website','language-switch-demo'),('google-jidoeneun-naoneunde-mun-euiga-eobsdamyeon-eodibuteo-bolkka','inquiry-gap-demo')]
regression=[]
for slug,marker in old:
    h=BeautifulSoup(get('/blog/'+slug),'html.parser');a=h.find('article')
    figures=a.find_all('figure');assert len(figures)==1,(slug,len(figures))
    assert a.select_one('#'+marker),(slug,marker)
    regression.append({'slug':slug,'figures':1,'marker':marker})
result={'base':base,'photo_after_first_h2':True,'gif_after_second_section_first_paragraph':True,'figures':2,'original_article_text_equal':True,'canonical_equal':True,'asset_bytes_match_source':assets,'existing_three_figures_preserved':regression}
(out/'verification.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(result,ensure_ascii=False))
