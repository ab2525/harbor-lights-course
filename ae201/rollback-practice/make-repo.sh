#!/bin/sh
# Build a fresh practice repository: sh make-repo.sh <new-folder>
# Stage one (tickets 1 to 4) is merged and tagged gate-1. Stage two (tickets 5 to 9) is unstarted.
set -e
dest=${1:?usage: sh make-repo.sh <new-folder>}
[ -e "$dest" ] && { echo "$dest already exists" >&2; exit 1; }
here=$(cd "$(dirname "$0")" && pwd)
mkdir -p "$dest"
cp -R "$here/base/." "$dest/"
cd "$dest"
git init -q -b main
commit() { # message, hour
  d=$(printf '2026-02-02T%02d:00:00Z' "$2")
  git add -A
  GIT_AUTHOR_DATE=$d GIT_COMMITTER_DATE=$d git -c user.name='Course practice' -c user.email='practice@example.invalid' commit -q -m "$1"
}
commit 'Plan, contract, tickets and gate evidence (ticket 1)' 0
i=1
for t in t02 t03 t04; do
  cp -R "$here/stage-one/$t/." .
  msg=$(cat MERGE.txt); rm MERGE.txt
  commit "$msg" "$i"
  i=$((i + 1))
done
git tag gate-1
echo "Built $dest on main, tagged gate-1. Next: cd $dest && python3 -m venv .venv && . .venv/bin/activate && pip install -r requirements.txt"
