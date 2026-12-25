#!/usr/bin/env bash
set -eu

cat > birds.txt <<'EOF'
wren
owl
teal
wren
wren
owl
wren
EOF

# Four small programs, one job each, joined only by lines of text.
< birds.txt sort |  # only sorts: equal names end up side by side
  uniq -c |         # only counts: one line per run of equal names
  sort -rn |        # the same sort again, now on uniq's output
  head -n1          # only trims: prints "4 wren"

# A pipeline reads and writes text too, so it is a new small tool.
tally() { sort | uniq -c | sort -rn; }

# Its output feeds a program it knows nothing about.
tally < birds.txt | awk '{ print $2 }' > checklist.txt
