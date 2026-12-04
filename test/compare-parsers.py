#!/usr/bin/env python3
import argparse, csv, pathlib, re, subprocess, time, collections, hashlib, os, tempfile, atexit, shutil
p=argparse.ArgumentParser(); p.add_argument('baseline'); p.add_argument('candidate'); p.add_argument('sources'); p.add_argument('--cli',required=True); p.add_argument('--output',default='phase9-comparison.csv'); p.add_argument('--fixture',help='External FMP preflight fixture; defaults to POWERON_FIXTURE_DIR/RD.LOANAPP.FMP'); a=p.parse_args()
cli=str(pathlib.Path(a.cli).resolve()); roots=[pathlib.Path(x).resolve() for x in (a.baseline,a.candidate)]; source=pathlib.Path(a.sources).resolve()
files=sorted(f for f in source.rglob('*') if f.is_file() and not any(x.startswith('.') for x in f.relative_to(source).parts))
cache=tempfile.mkdtemp(prefix='poweron-compare-')
atexit.register(shutil.rmtree,cache,ignore_errors=True)
envs={root:dict(os.environ,XDG_CACHE_HOME=str(pathlib.Path(cache)/str(i))) for i,root in enumerate(roots)}
if roots[0]==roots[1]: p.error('Parser roots must differ')
for root in roots:
 if not (root/'src/parser.c').is_file(): p.error(f'Missing generated parser: {root}')
if (roots[0]/'src/parser.c').read_bytes()==(roots[1]/'src/parser.c').read_bytes(): p.error('Generated parsers are identical')
def parse(root,f):
 t=time.perf_counter(); r=subprocess.run([cli,'parse',str(f)],cwd=root,env=envs[root],capture_output=True,text=True,errors='replace'); elapsed=time.perf_counter()-t
 raw=r.stdout; summary='\n'.join(x for x in raw.splitlines() if x.startswith(str(f))); tree='\n'.join(x for x in raw.splitlines() if not x.startswith(str(f)))
 errors=len(re.findall(r'\((?:ERROR|MISSING)(?=\s|\))',tree)); errors=max(errors,len(re.findall(r'\((?:ERROR|MISSING)(?=\s|\))',summary))); valid=tree.lstrip().startswith('(') and r.returncode in (0,1) and (r.returncode==0 or errors>0)
 return dict(valid=valid,errors=errors,exit=r.returncode,hash=hashlib.sha256(tree.encode()).hexdigest(),declarations=len(re.findall(r'\(variable_declaration\b',tree)),assignments=len(re.findall(r'\(assignment_expression\b',tree)),seconds=round(elapsed,4))
fixture_arg=a.fixture
if not fixture_arg:
 fixture_dir=os.environ.get('POWERON_FIXTURE_DIR')
 if not fixture_dir: p.error('Provide --fixture or set POWERON_FIXTURE_DIR')
 fixture_arg=pathlib.Path(fixture_dir)/'RD.LOANAPP.FMP'
fixture=pathlib.Path(fixture_arg).expanduser().resolve()
if not fixture.is_file(): p.error(f'Missing preflight fixture: {fixture}')
old,new=(parse(root,fixture) for root in roots)
print(f"Preflight: baseline errors={old['errors']}, candidate errors={new['errors']}",flush=True)
if not (old['valid'] and new['valid'] and old['errors']>0 and new['errors']==0 and old['hash']!=new['hash']):
 p.error('Preflight failed: expected baseline errors and clean, different candidate tree')
counts=collections.Counter(); groups=collections.Counter()
with open(a.output,'w',newline='') as out:
 fields=['file','type','status']+[f'{side}_{k}' for side in ('old','new') for k in ('valid','errors','exit','hash','declarations','assignments','seconds')]; w=csv.DictWriter(out,fieldnames=fields); w.writeheader()
 for i,f in enumerate(files,1):
  old,new=(parse(root,f) for root in roots)
  if not old['valid'] or not new['valid']: status='tool_failure'
  elif old['errors']>0 and new['errors']==0: status='fixed'
  elif old['errors']==0 and new['errors']>0: status='regression'
  elif new['errors']<old['errors']: status='improved'
  elif new['errors']>old['errors']: status='worse'
  elif old['hash']!=new['hash']: status='changed'
  else: status='unchanged'
  kind=f.suffix.upper() if f.suffix.upper() in ('.DEF','.PRO','.FMP','.SET') else 'other/driver'; counts[status]+=1; groups[kind,status]+=1
  w.writerow(dict(file=str(f.relative_to(source)),type=kind,status=status,**{f'{side}_{k}':v for side,d in [('old',old),('new',new)] for k,v in d.items()})); out.flush()
  if i%100==0: print(f'{i}/{len(files)}',flush=True)
print(dict(counts)); print('By type:'); print('\n'.join(f'{k}: {v}' for k,v in sorted(groups.items())))
