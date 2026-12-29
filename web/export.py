"""Rebuild browser data directly from the Chinese notebook.
Run from the project root with the optional Mouse32 NWB present.
"""
import os,sys,json,io,base64,pathlib,re,contextlib
from pathlib import Path
os.environ.update(NEURAL_STATIC='1',MPLBACKEND='Agg')
import matplotlib.pyplot as plt
from PIL import Image
import numpy as np
cs=json.loads(next(Path('.').glob('2026*.ipynb')).read_text())['cells']
out=Path('docs/data')
figures=Path('docs/fig')
for d in [out,figures]:d.mkdir(parents=True,exist_ok=True)
def clean(a):
    if isinstance(a,dict):return {k:clean(v) for k,v in a.items()}
    if isinstance(a,np.ndarray):return clean(a.tolist())
    if isinstance(a,(list,tuple)):return [clean(v) for v in a]
    if isinstance(a,(float,np.floating)):return round(float(a),8)
    if isinstance(a,np.integer):return int(a)
    return a
def dump(name,data):
    (out/(str(name)+'.json')).write_text(json.dumps(clean(data),ensure_ascii=False,separators=(',',':'),allow_nan=False))
def webp(p,im):
    im.convert('RGB').save(figures/(p+'.webp'),quality=94,method=5)
ns={}
meta={}
def explore(draw,**params):
    meta[i]=list(params.values())
def show(*args,**kwargs):
    for num in plt.get_fignums():
        f=plt.figure(num)
        if i not in (10,15,197,222):
            global seq
            stream=io.BytesIO()
            f.savefig(stream,dpi=128,bbox_inches="tight",pad_inches=.12)
            stream.seek(0)
            webp(f'{i}-{seq}-en',Image.open(stream))
            seq+=1
        plt.close(f)
plt.show=show
def calc(code):return eval(code,ns)
for i,c in enumerate(cs):
    if c['cell_type']!='code':continue
    seq=0
    s=''.join(c['source'])
    if i==5:s+='\ncn=None'
    if i==6:exec(s,ns);ns['explore']=explore;continue
    print(i,c['id'],flush=True)
    with contextlib.redirect_stdout(io.StringIO()):exec(s,ns)
    if i not in meta and i not in (10,15,197,222):
        num=0
        for o in c.get('outputs',[]):
            if 'image/png' in o.get('data',{}):
                webp(f'{i}-{num}-zh',Image.open(io.BytesIO(base64.b64decode(o['data']['image/png']))))
                num+=1
        if num!=seq: print('check static figures',i,num,seq)
    if i==106:dump('eye',ns['eye_signal'])
    if i==172:dump(172,ns['rate7'])
    if i==191:dump(191,calc('[sleep_xy,in_degrees(mouse_pref),mouse_cr[mouse_pairs]]'))
    if i==232:
        dump(i,calc('[mouse_rates.T*.25,tuning_hd[2].T,test_spikes[seq16].T,tuning_hd[2][te_bin[seq16]].T]'))
    if i==239:
        exec("""scores=[]
for m in range(32):
    def merged(arr):
        return arr if m==31 else np.c_[arr[:,:m],arr[:,m:].sum(axis=1)]
    pr=posterior_count(merged(test_spikes),merged(tuning_hd[2]),prior_hd)
    scores.append([mean_error(pr),*pr[ab_idx]])
""",ns)
        dump(i,ns['scores'])
    if i==248:
        exec("""turns_export=[]
for amp in range(11):
    gg,theta_exp,xx_export=simulate_hd(amplitude=amp)
    predicted=predict_angles(xx_export[gg<6],theta_exp[gg<6],xx_export[gg>=6])
    turns_export.append([in_degrees(theta_exp[gg>=6]),in_degrees(predicted),angle_error(predicted,theta_exp[gg>=6])])
""",ns)
        dump(i,ns['turns_export'])
    if i==293:dump(i,np.random.default_rng(42).normal(size=60))
    if i==303:
        exec("""post_browser=[]
for ww in inspect_range:
    ii=np.searchsorted(test_rows,ww)
    seg=np.cumsum(fresh)
    jj=(seg==seg[ii])&(np.abs(test_rows-ww)<=5)
    post_browser.append([filtered_hd[ii],smooth_hd[ii],in_degrees(true_hd[ii]),test_rows[jj]-ww,in_degrees(angle_from_bins(filtered_hd[jj])),in_degrees(angle_from_bins(smooth_hd[jj]))])
""",ns)
        dump(i,ns['post_browser'])
    if i==321:dump(i,calc('[(unit_train[(unit_train-t>=-.2)&(unit_train-t<.4)]-t)*1000 for t in onset[held16]]'))
    if i==331:
        exec("""ps16=spectrum16(resp16,1250)[1]
fc_exp=[]
for howmany in range(1,101):
    avg_exp=resp16[:howmany].mean(0)
    fc_exp.append([avg_exp,ps16[:howmany].mean(0)[2:33],spectrum16(avg_exp,1250)[1][2:33],band16(resp16[:howmany]).mean(),band16(avg_exp)])
""",ns)
        dump(i,calc('[resp16[:6],fc_exp]'))
    if i==333:dump(i,calc('[closed16.astype(int),stable16.astype(int),span16,eye_scores16(200)[1]]'))
    if i==336:dump(i,calc('[sp16,frame16,cell16]'))
    if i==338:dump(i,calc('[single_ca16(m/20) for m in range(15)]'))
    if i==346:
        exec("""web_fp=[]
for ev_exp in [valve16[clear16],first_lick[clear16]]:
    raw_exp=aligned16(photo_clock,dff16,ev_exp)
    web_fp.append([aligned16(photo_clock,ref405,ev_exp).mean(0)*1000,raw_exp,(first_lick[clear16]-ev_exp),raw_exp.mean(0),aligned16(published_t,rec["photo_dff"],ev_exp).mean(0)])
""",ns)
        dump(i,ns['web_fp'])
assert len(meta)==29 and ns['field_ready'] and ns['mouse_ready']
dump("controls",meta)
print("Exported",len(meta),"experiments.")
