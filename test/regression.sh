#!/usr/bin/env bash
set -u
cd "$(dirname "$0")/.." || exit 1
work=$(mktemp -d) || exit 1
trap 'rm -rf "$work"' EXIT
status=0
for ext in DEF FMP; do
  file="test/fixtures/RD.LOANAPP.$ext"
  out="$work/$ext.tree"
  rc=0
  npx tree-sitter parse "$file" > "$out" || rc=$?
  count=$(grep -Ec '\((ERROR|MISSING)([[:space:]]|\))' "$out" || true)
  printf '%s: %s matching error lines (parse exit %s)\n' "$file" "$count" "$rc"
  if [ "$rc" -ne 0 ] || [ "$count" -ne 0 ]; then status=1; fi
  if [ "$ext" = DEF ]; then
    sed -E 's/(\)*) ; (\[[0-9]+, [0-9]+\] - \[[0-9]+, [0-9]+\])$/ \2\1/' "$file.phase8.tree" > "$work/DEF.baseline"
    if diff -u "$work/DEF.baseline" "$out" > "$work/def.diff"; then
      echo 'DEF tree matches baseline exactly'
    else
      echo 'DEF tree differs from supplied baseline; inspect diff:'
      head -80 "$work/def.diff"
      status=1
    fi
  else
    for node in variable_declaration assignment_expression for_statement if_statement; do
      nodes=$(grep -Ec "\\($node([[:space:]]|\\))" "$out" || true)
      printf '  %s: %s\n' "$node" "$nodes"
      if [ "$node" = variable_declaration ]; then
        [ "$nodes" -eq 0 ] || status=1
      else
        [ "$nodes" -gt 0 ] || status=1
      fi
    done
  fi
done
exit "$status"
