"""From repo root, run python web/build.py after web/export.py."""
from pathlib import Path
import html,json,re
from markdown_it import MarkdownIt
from bs4 import BeautifulSoup
from PIL import Image
md=MarkdownIt("commonmark",{"html":True}).enable('table')
dst=Path('docs/data')
n=json.loads(next(Path('.').glob("2026*.ipynb")).read_text())
english={int(k):v.strip() for k,v in [l.split(' ',1) for l in Path('web/english.txt').read_text().splitlines() if l.strip()]}
ch_labels={104:['Roesler · EEG Eye State (2013)','CC BY 4.0'],134:['Pearson (1901)'],142:['Isomap'],149:['Mouse32-140822','Original dataset','Pynapple'],192:['The Brain from Inside Out'],198:['Gardner et al. (2022)','Data and code'],223:['Takens (1981)','Locally linear embedding','UMAP'],225:['Taube, Muller & Ranck (1990), II'],281:['Bialek et al. (1991)'],316:['Allen OpenScope','Data provenance'],326:['Westerberg et al. · OpenScope'],328:['Time alignment'],332:['Origin of field potentials','EEG Eye State'],335:['Allen recording 102086'],348:['Jeong et al. (2022)','Public data'],350:['EEG Eye State','Head direction data','Head direction and sleep','Grid cells','Motor dynamics','Spatial decoding','Retinal coding','Group cross-validation']}
def no_ch(s):
    for a,b in [('上次向左','previously left'),('下一窗向右','right next'),('其他','otherwise'),('被舍去','discarded'),('左','L'),('右','R')]:s=s.replace(a,b)
    return s
def render(s):
    expr=[]
    def token(m):
        expr.append(m.group())
        return 'NNEXPR'+str(len(expr)-1)+'END'
    s=re.sub(r'\$\$[\s\S]*?\$\$|\$[^$\n]+\$',token,s)
    s=s.replace('<summary>','\n<summary>').replace('</summary>', '</summary>\n\n')
    t=md.render(s.strip())
    def formula(m):
        f=expr[int(m[1])]
        if f.startswith('$$'):return '<span class="equation">'+html.escape(f[2:-2].strip())+'</span>'
        return '<span class="math">'+html.escape(f[1:-1])+'</span>'
    t=re.sub('NNEXPR([0-9]+)END',formula,t)
    return t.replace('<a href=', '<a target="_blank" rel="noopener noreferrer" href=')
TABLE11='''|Heading|N = 0|N = 1|Total|
|---|---:|---:|---:|
|Left|1/2|0|1/2|
|Right|0|1/2|1/2|
|Total|1/2|1/2|1|'''
TABLE16='''|Question|What to request|First calculation|Change one thing|
|---|---|---|---|
|Does firing rise?|Spikes, units, onsets, valid intervals|Within-trial rate change|Use fresh presentations|
|Can we tell gratings apart?|Population counts and trial order|Hold out groups|Use prestimulus spikes|
|Is the response repeatable?|Voltage, reference, timing, sample rate|Mean voltage and trial powers|Swap averaging and squaring|
|Eyes open or closed?|Lead, state boundaries, artifact flags|Band power distributions|Test later or on a new person|
|Can we see one spike?|Aligned clocks, cell and neuropil|Local fractional response|Check silent windows|
|Valve or lick?|Reference, signal, pulse and lick times|Event-triggered change|Seek dissociated events|'''
pages={};index=[];refs=[]
for i,c in enumerate(n['cells']):
    if i<7:continue
    s=''.join(c['source']).strip()
    chap=re.fullmatch('part-([0-9]+)',c['id'])
    if chap:
        p=int(chap[1]);pages[p]=[]
        index.append({'title':[re.sub(r'^## \d+\s*','',s.splitlines()[0]),english[i].split('|')[0]],'items':[]})
    item={'i':i}
    if c['cell_type']=='markdown':
        if i==316:s=s.replace('本章可直接接在第 0 部分后运行。只在 Colab 打开讲义时，先勾选第 0 部分的 `DOWNLOAD_PRACTICE`。在仓库目录里可直接读取文件。','')
        if i==53:s=s.replace('将 `animate` 改成 `True` 可以播放。','在原始 Notebook 中，将 `animate` 改成 `True` 可以播放。')
        if i==134:s=s.replace("开头漫画里的","仓库首页漫画里的")
        en=english[i].replace('`1.2','Section 1.2').replace(chr(96)+'1.2','Section 1.2')
        if chap:s=s.partition('\n')[2];en=en.partition('|')[2]
        forms=re.findall(r'\$\$[\s\S]*?\$\$',s)
        assert en.count('@')==len(forms),(i,len(forms),en.count('@'))
        # Preserve absolute values and norms inside inline TeX.
        en=''.join(part if j%2 else part.replace('|','\n\n') for j,part in enumerate(re.split(r'(\$[^$]+\$)',en)))
        en=en.replace('TABLE11',TABLE11).replace('TABLE16',TABLE16)
        if en.startswith('?'):
            q,_,a=en[1:].partition('\n\n');en='<details>\n<summary>'+q+'</summary>\n\n'+a+'\n\n</details>'
        for f in forms:en=en.replace('@','\n\n'+no_ch(f)+'\n\n',1)
        if i==255:s=s.replace('这就是**','这就是 **').replace('）**的一种','）** 的一种')
        zh=render(s)
        links=[]
        for j,a in enumerate(BeautifulSoup(zh,'html.parser').find_all('a')):
            title=a.get_text()
            label=title.replace('等','et al.').replace('、',', ').replace(' 和 ',' & ').replace('（',' (').replace('）',')').replace('，',', ')
            if i in ch_labels:label=ch_labels[i][j]
            url=a['href']
            refs.append([p,i,title,label,url])
            links.append(f'<a href="{url}">{label}</a>')
        if links:en+='\n\n<p class="refs">'+' · '.join(links)+'</p>'
        item.update(zh=zh,en=render(en))
        for lang in ['zh','en']:
            assert '$' not in item[lang] and 'NNEXPR' not in item[lang], (i,lang)
    else:
        item['code']=s
        item['imgs']=sum('image/png' in o.get('data',{}) for o in c.get('outputs',[]))
        item['log']='\n'.join(''.join(o.get('text',[])).strip() for o in c.get('outputs',[]) if 'text' in o)
        item['enlog']='\n'.join(l for l in item['log'].splitlines() if not re.search('[一-龥]',l)) if not re.search('[一-龥]',item['log']) else ''
        if 'explore(' in s or i in (10,15,197,222):index[-1]['items'].append(i)
        elif item['imgs']:
            item['sizes']={}
            for lang in ['zh','en']:
                item['sizes'][lang]=[]
                for j in range(item['imgs']):
                    with Image.open(Path('docs/fig')/f'{i}-{j}-{lang}.webp') as im:
                        item['sizes'][lang].append(im.size)
    pages[p].append(item)
def save(k,d): (dst/(k+'.json')).write_text(json.dumps(d,ensure_ascii=False,separators=(',',':')))
for p,items in pages.items():save('ch'+str(p),items)
save('index',dict(ch=index,refs=refs))
print(len(index),'chapters',len(refs),'links',sum(len(x['items']) for x in index),'interactive figures')
