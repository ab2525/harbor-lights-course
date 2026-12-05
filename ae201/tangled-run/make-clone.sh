#!/bin/sh
# Build a fresh copy of the tangled run: sh make-clone.sh <new-folder>
# History is replayed from merges/, one commit per merged pull request, in merge order.
set -e
dest=${1:?usage: sh make-clone.sh <new-folder>}
[ -e "$dest" ] && { echo "$dest already exists" >&2; exit 1; }
here=$(cd "$(dirname "$0")" && pwd)
mkdir -p "$dest"
cp -R "$here/base/." "$dest/"
cp "$here/../plans/regatta-entries.md" "$dest/docs/plan.md"
cd "$dest"
git init -q -b main
commit() { # message, hour
  d=$(printf '2026-01-12T%02d:00:00Z' "$2")
  git add -A
  GIT_AUTHOR_DATE=$d GIT_COMMITTER_DATE=$d git -c user.name='Overnight run' -c user.email='run@example.invalid' commit -q -m "$1"
}
commit 'Plan and entry message contract (ticket 1)' 0
i=1
for m in "$here"/merges/*/; do
  cp -R "$m." .
  msg=$(cat MERGE.txt); rm MERGE.txt
  commit "$msg" "$i"
  i=$((i + 1))
done
echo "Built $dest: $(git rev-list --count HEAD) commits on main. Next: cd $dest && python3 -m venv .venv && . .venv/bin/activate && pip install -r requirements.txt"
