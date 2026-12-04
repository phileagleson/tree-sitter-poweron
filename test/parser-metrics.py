#!/usr/bin/env python3
"""Compare generated Tree-sitter parser metadata without building either parser."""
import argparse
import re
from pathlib import Path

KEYS = ('LANGUAGE_VERSION', 'STATE_COUNT', 'LARGE_STATE_COUNT', 'SYMBOL_COUNT', 'ALIAS_COUNT', 'TOKEN_COUNT', 'EXTERNAL_TOKEN_COUNT', 'FIELD_COUNT', 'PRODUCTION_ID_COUNT')

def metrics(root):
    path = root / 'src' / 'parser.c'
    source = path.read_text(encoding='utf-8')
    defines = dict(re.findall(r'^#define\s+(\w+)\s+(\d+)\s*$', source, re.M))
    if 'STATE_COUNT' not in defines:
        raise ValueError(f'No STATE_COUNT found in {path}')
    return {'parser.c bytes': path.stat().st_size, **{k: int(defines[k]) if k in defines else None for k in KEYS}}

def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('baseline', type=Path)
    ap.add_argument('candidate', type=Path)
    args = ap.parse_args()
    try:
        old, new = metrics(args.baseline), metrics(args.candidate)
    except (OSError, ValueError) as exc:
        ap.error(str(exc))
    print(f'{"Metric":<24} {"Phase 8":>12} {"Phase 9":>12} {"Delta":>12} {"Change":>10}')
    for key, a in old.items():
        b = new[key]
        delta = f'{b-a:+,}' if a is not None and b is not None else 'n/a'
        pct = f'{(b-a)/a:+.2%}' if a and b is not None else 'n/a'
        print(f'{key:<24} {str(a) if a is not None else "n/a":>12} {str(b) if b is not None else "n/a":>12} {delta:>12} {pct:>10}')
    if old['LANGUAGE_VERSION'] != new['LANGUAGE_VERSION']:
        print('WARNING: parser ABI versions differ; regenerate with the same CLI before benchmarking.')

if __name__ == '__main__':
    main()
