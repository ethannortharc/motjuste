"""Writes demos/<slug>.html, and examples/<slug>.<ext> for code patterns, with Claude Code on the subscription of
whoever runs it. Model output: look at every piece before it is merged.

    python3 tools/make-demos.py --list                which terms have none (no calls)
    python3 tools/make-demos.py --only a,b            make these
    python3 tools/make-demos.py --all --threads 8     make every missing one

One call per term, about 20,000 tokens; a piece that fails tools/check-demo.cjs is asked again with the faults
named, twice at most. A piece that exists is left alone unless --redo is given.
"""
import argparse,concurrent.futures as cf,glob,json,os,re,subprocess,sys,tempfile
HERE=os.path.dirname(os.path.abspath(__file__)); W=os.path.dirname(HERE); OUT=W+'/demos'
CWD=tempfile.mkdtemp(prefix='motjuste-gen-')
REDO=False
EXT={'typescript':'ts','javascript':'js','python':'py','golang':'go','csharp':'cs','kotlin':'kt','rust':'rs','ruby':'rb','bash':'sh','shell':'sh','yml':'yaml','dockerfile':'dockerfile'}
SYS="""You are a senior visual designer and front-end engineer. You make one live demo for a dictionary of design terms. A visitor sees the demo running, then copies its code into their own project.

Two things decide whether it is good:
1. The term is unmistakable at a glance, also when the demo is shown as a thumbnail 380 px wide, and it holds up at full size. It should look like finished work by a designer with taste, not like a template.
2. The part to copy is small, clean and works alone.

Format: one self-contained HTML document, with exactly this shape:
<!doctype html>
<html lang="en">            (or "zh-CN" when the copy is Chinese)
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>invented title</title>
<style id="core">  the reusable part: the CSS that makes the term what it is. Classes start with the term's slug (.slug, .slug__part, .slug--variant). Values worth changing are custom properties on the root class, with a short comment each. Nothing in it depends on the scene.  </style>
<style id="scene">  everything only this demo needs: page background, placement, copy styling, extra decoration  </style>
</head>
<body> the scene ... with, once, <!-- use:start --> the smallest markup that shows the reusable part (with any inline SVG defs it needs) <!-- use:end --> ... </body>
</html>
The fragment between the two markers, together with the core style alone, must render as a clear, good-looking example of the term by itself, so it must not lean on scene classes.

Rules:
- HTML, CSS and inline SVG only. No JavaScript, no event attributes, no external files or URLs, no web fonts, no raster images. data:image/svg+xml is allowed. Use good system font stacks. A copy drawn by <use> does not see the ancestors of its original: give the shapes inside a class or id of their own, not `.a .b` selectors, and give the <use> the fill its original has from the group around it. An SVG filter over something that moves is worked out again for every frame, slowly in Safari: move what lies outside the filter, or hold still there inside @supports (font:-apple-system-body).
- Text is never cut off, never overlaps other text, never smaller than 12px.
- Interactive things really work, by native means: details, checkbox, radio, popover, :hover, :focus-visible, scroll snap. The demo already shows the telling state without anyone touching it.
- Motion runs by itself in a calm loop, is recognisable at any moment it is looked at, and stops under prefers-reduced-motion in a state that still shows the term.
- It must work in current Chrome, Safari and Firefox. Where only one engine supports a feature, the fallback still shows the term.
- Invented names and copy only: no real people, brands, products or a living artist's work.
- Do not write the term's name, and do not explain the term, in anything visible.
- Keep the code economical: use <use>, <pattern>, gradients and nth-child instead of repeating markup. Aim for less than 14 KB in all, with a core of usually 25-70 lines.
Reply with the HTML document only."""
IDEA="""You are an information designer making one live picture for a dictionary of precise words. The word below names an idea, a method or a way of building software, not a look. Visitors should understand it within ten seconds from the picture, also when it is shown as a thumbnail 380 px wide.

Choose the form that shows this idea best, and make it concrete with one small invented case that runs through the whole picture:
- a mechanism (a pattern, an architecture, a protocol): a diagram of the parts with what passes between them moving along the lines in a calm loop, the telling moment visible at any time (the breaker open, the payment being undone);
- a method or framework: the thing itself, filled in for the invented case (the A3 sheet, the five whys going down, the matrix with its items placed), never an empty template;
- a way of writing, talking or prompting: a real before and after, or the text itself with its parts marked.
It should look like the work of a designer with taste: a clear focal point, few words, a palette of its own that suits the case. No generic row of rounded boxes with icons, no gradient background for decoration.

Format: one self-contained HTML document: <!doctype html>, <html lang="en">, <head> with charset, viewport and an invented title, one <style id="scene">, then the body.
Rules:
- HTML, CSS and inline SVG only. No JavaScript, no event attributes, no external files or URLs, no web fonts, no raster images. Use good system font stacks. A copy drawn by <use> does not see the ancestors of its original: give the shapes inside a class or id of their own, not `.a .b` selectors, and give the <use> the fill its original has from the group around it. An SVG filter over something that moves is worked out again for every frame, slowly in Safari: move what lies outside the filter, or hold still there inside @supports (font:-apple-system-body).
- Text is never cut off, never overlaps other text or lines, never smaller than 12px (13px or more at 1280 wide). Short labels in the picture are welcome; do not write the word itself and do not add an explaining paragraph.
- Motion is CSS only, calm, understandable at any moment, and stops under prefers-reduced-motion in a state that still shows the idea.
- Works in current Chrome, Safari and Firefox.
- Invented names only: no real people, brands or products.
- Less than 14 KB, using <use>, <pattern> and nth-child instead of repeating markup.
{code}Reply with nothing else."""
CODE="""After the document, add one fenced code block (``` with its language) of 12 to 40 lines: the same invented case as real, idiomatic, correct code that shows the pattern and nothing else, in the language where it is most at home (TypeScript, Python, Go, Java, SQL, YAML...). Comment only the lines where the pattern happens.
"""
FLUID="Size: a page that fills its window. It is shown at 1280x800, where everything fits without scrolling the page (a list may scroll inside its own box), and at 390x800, where it re-arranges itself for a phone with no sideways scrolling."
BOARD="Size: a picture board. The body holds one root element exactly 1280x800 CSS px (body margin 0, nothing outside it), best as one <svg viewBox=\"0 0 1280 800\" width=\"1280\" height=\"800\"> or a fixed box. The site scales it. The core holds the palette, filters' classes, patterns and treatments that make the style reusable."
EXTRA={
'liquid-glass':"The glass must bend what is behind it, not merely blur it. backdrop-filter:url(#filter) with feDisplacementMap works only in Chromium, so make a version that shows refraction everywhere: for instance the scene art is an SVG <symbol>, and each glass element draws the same art again inside its own shape, enlarged and displaced towards the rim, with a bright rim line and moving specular highlight on top; use backdrop-filter as an enhancement in the core.",
}
PAINT="Use code to its full painterly extent: layered feTurbulence and feDisplacementMap for brush and paper, many short strokes by <pattern> and <use>, soft masks, gradients and blend modes. Avoid a clip-art look."
IDEA_TYPES=('code-pattern','methodology','protocol','writing')
def plain(v):
    """a value of the YAML head as the words it stands for; the heads keep each on one line"""
    v=v.strip()
    if len(v)>1 and v[0]==v[-1]=="'": return v[1:-1].replace("''","'")
    return json.loads(v) if len(v)>1 and v[0]==v[-1]=='"' else v
def terms():
    """slug -> what the prompt needs, all of it from the term's own file; tools/scenes.json may add a scene"""
    T={}; scenes=json.load(open(HERE+'/scenes.json',encoding='utf-8'))
    for f in sorted(glob.glob(W+'/terms/*.md')):
        s=os.path.basename(f)[:-3]; head,_,body=open(f,encoding='utf-8').read().partition('\n---\n'); head=head.split('\nconfusables:')[0]
        ty=re.search(r'^type:\s*(\S+)',head,re.M).group(1); x=scenes.get(s,{}); en=lambda key:plain((re.search(rf'^{key}:\n(?:  .*\n)*?  en: (.*)$',head,re.M) or [0,''])[1])
        if x.get('medium')=='none': continue
        T[s]=dict(idea=ty in IDEA_TYPES,slug=s,en=en('name'),d=en('definition'),points=[plain(p) for p in re.findall(r'^ {2,4}en: (.*)$',head.split('\nchecklist:\n',1)[-1],re.M)][:8],scene=x.get('scene',''),medium=x.get('medium','html'),
            fluid=not re.search(r'^\s*- design/(art|graphic)$',head,re.M),type=ty,body=body.strip()[:2500])
    empty=[s for s,t in T.items() if not t['points'] or not t['d']]
    if empty: sys.exit('no key points or meaning read from: '+' '.join(empty[:8]))
    return T
def prompt(t):
    if t['idea']: return '\n\n'.join([f"Word: {t['en']}",f"Meaning: {t['d']}","Key points:\n"+'\n'.join('- '+p for p in t['points']),"Background from the dictionary, for you only:\n"+t['body'],FLUID])
    a=[f"Term: {t['en']}",f"Slug: {t['slug']}",f"Meaning: {t['d']}","What one must be able to see:\n"+'\n'.join('- '+p for p in t['points']),*([f"Scene (a starting point, improve it if you see a better one): {t['scene']}"] if t['scene'] else []),FLUID if t['fluid'] else BOARD]
    if t['medium']=='image': a.append(PAINT)
    if t['slug'] in EXTRA: a.append(EXTRA[t['slug']])
    return '\n\n'.join(a)
def call(p,sys_=None):
    env={a:b for a,b in os.environ.items() if a not in('ANTHROPIC_API_KEY','ANTHROPIC_BASE_URL')}
    r=subprocess.run(['claude','-p','--safe-mode','--system-prompt',sys_ or SYS,'--tools','','--strict-mcp-config','--no-session-persistence','--output-format','json','--permission-prompts','none','--model','claude-opus-5-6','--effort','high'],input=p,capture_output=True,text=True,cwd=CWD,env=env,timeout=1200)
    try: d=json.loads(r.stdout)
    except ValueError: raise RuntimeError('no json: '+(r.stdout or r.stderr)[:200])
    if d.get('is_error'): raise RuntimeError('refused: '+str(d.get('result'))[:200])
    m=re.search(r'<!doctype html.*</html>',d['result'],re.S|re.I)
    c=re.search(r'```(\w+)\n(.*?)\n```',d['result'][m.end():],re.S) if m else None
    return (m.group(0)+'\n' if m else ''),((c.group(1).lower(),c.group(2)) if c else None),d.get('usage',{}).get('output_tokens',0)
def check(path):
    r=subprocess.run(['node',HERE+'/check-demo.cjs','--json',path],capture_output=True,text=True,timeout=180)
    if r.returncode not in(0,1): raise RuntimeError('check: '+r.stderr[:300])
    return json.loads(r.stdout)['faults']
def make(t,tries=3):
    p=prompt(t); s=t['slug']; best=None; used=0; needs=t['type']=='code-pattern'; sys_=IDEA.replace('{code}',CODE if needs else '') if t['idea'] else None
    if not REDO and os.path.exists(f'{OUT}/{s}.html'): return dict(slug=s,calls=0,tokens=0,bytes=0,faults=[])
    for n in range(tries):
        html,code,tok=call(p,sys_); used+=tok
        if not html: faults=['the reply held no complete HTML document']
        else:
            f=f'{CWD}/{s}.html'; open(f,'w',encoding='utf-8').write(html); faults=check(f)
            if t['idea'] and needs and not code: faults.append('the fenced code block after the document is missing')
            if best is None or len(faults)<len(best[1]): best=(html,faults,code)
        if not faults: break
        p=prompt(t)+'\n\nYour last version is below. A check in a real browser found these faults; repair them, keep what is good, and reply with the whole document again.\n- '+'\n- '.join(faults[:12])+'\n\n'+(html or '')
    if best:
        open(f'{OUT}/{s}.html','w',encoding='utf-8').write(best[0])
        if best[2]:
            os.makedirs(W+'/examples',exist_ok=True); lang,text=best[2]
            for old in glob.glob(f'{W}/examples/{s}.*'): os.remove(old)
            open(f"{W}/examples/{s}.{EXT.get(lang,lang)}",'w',encoding='utf-8').write(text.rstrip()+'\n')
    return dict(slug=s,calls=n+1,tokens=used,bytes=len(best[0]) if best else 0,faults=best[1] if best else ['nothing usable'])
def main():
    a=argparse.ArgumentParser(); a.add_argument('--only'); a.add_argument('--all',action='store_true'); a.add_argument('--list',action='store_true'); a.add_argument('--redo',action='store_true'); a.add_argument('--threads',type=int,default=8); a=a.parse_args(); global REDO; REDO=a.redo
    T=terms(); os.makedirs(OUT,exist_ok=True)
    want=a.only.split(',') if a.only else list(T); bad=[s for s in want if s not in T]
    if bad: sys.exit('no such term: '+', '.join(bad))
    todo=[T[s] for s in want if a.redo or not os.path.exists(f'{OUT}/{s}.html')]
    print(f'{len(T)} terms, {len(todo)} to make: {len(todo)} to {3*len(todo)} calls',flush=True)
    if a.list or not(a.only or a.all): return
    stop=0
    with cf.ThreadPoolExecutor(a.threads) as ex:
        fs={ex.submit(make,t):t['slug'] for t in todo}
        for i,f in enumerate(cf.as_completed(fs),1):
            try: r=f.result(); stop=0; print(i,r['slug'],r['calls'],r['tokens'],r['bytes'],'; '.join(r['faults'])[:200] or 'ok',flush=True)
            except Exception as e:
                stop+=1; print(i,fs[f],'ERR',repr(e)[:260],flush=True)
                if stop>=6: ex.shutdown(cancel_futures=True,wait=False); print('six failures in a row: stopped'); os._exit(2)
if __name__=='__main__': main()
