#!/usr/bin/env bash
set -u
fixture_dir=${1:-${POWERON_FIXTURE_DIR:-}}
if [ -z "$fixture_dir" ]; then
  echo "Usage: $0 FIXTURE_DIR (or set POWERON_FIXTURE_DIR)" >&2
  exit 2
fi
fixture_dir=$(cd "$fixture_dir" && pwd -P) || exit 2
for name in RD.LOANAPP.DEF RD.LOANAPP.DEF.phase8.tree RD.LOANAPP.FMP; do
  [ -f "$fixture_dir/$name" ] || { echo "Missing fixture: $fixture_dir/$name" >&2; exit 2; }
done
cd "$(dirname "$0")/.." || exit 1
work=$(mktemp -d) || exit 1
trap 'rm -rf "$work"' EXIT
status=0
for ext in DEF FMP; do
  file="$fixture_dir/RD.LOANAPP.$ext"
  out="$work/$ext.tree"
  rc=0
  XDG_CACHE_HOME="$work/cache" npx tree-sitter parse "$file" > "$out" || rc=$?
  count=$(grep -Ec '\((ERROR|MISSING)([[:space:]]|\))' "$out" || true)
  printf '%s: %s matching error lines (parse exit %s)\n' "$file" "$count" "$rc"
  if [ "$rc" -ne 0 ] || [ "$count" -ne 0 ]; then status=1; fi
  if [ "$ext" = DEF ]; then
    if diff -u "$file.phase8.tree" "$out" > "$work/def.diff"; then
      echo 'DEF tree matches baseline exactly'
    else
      echo 'DEF tree differs from supplied baseline; inspect diff:'
      head -80 "$work/def.diff"
      status=1
    fi
  fi
done
exit "$status"
