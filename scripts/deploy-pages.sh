#!/usr/bin/env bash
#
# Deploy the interactive hiding-options explainer to the gh-pages branch.
#
# Workflow:
#   1. Edit the source files in .gitbook/assets/ as usual:
#        - hiding-options-explainer.html   (the full guide)
#        - hiding-options-embed.html        (the compact version GitBook embeds)
#        - oembed.json                      (lets GitBook render the embed inline)
#   2. Run:  ./scripts/deploy-pages.sh
#        (or  DRY_RUN=1 ./scripts/deploy-pages.sh  to build the commit but NOT push)
#
# It rebuilds the gh-pages tree from the CURRENT contents of .gitbook/assets/,
# commits on top of the existing gh-pages branch (fast-forward, no force), and
# pushes. Your main branch and working tree are never touched — this uses git
# plumbing, so there is no branch checkout and no worktree.
#
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"
A=".gitbook/assets"

for f in "$A/hiding-options-explainer.html" "$A/hiding-options-embed.html" "$A/oembed.json"; do
  [ -f "$f" ] || { echo "ERROR: missing $f"; exit 1; }
done

# Hash the current file contents into the object store (does NOT stage anything).
FULL=$(git hash-object -w "$A/hiding-options-explainer.html")
EMBED=$(git hash-object -w "$A/hiding-options-embed.html")
OEMBED=$(git hash-object -w "$A/oembed.json")
NOJEKYLL=$(printf '' | git hash-object -w --stdin)
INDEX=$(printf '<!DOCTYPE html>\n<meta charset="utf-8">\n<title>Camouflage: Hiding Options</title>\n<meta http-equiv="refresh" content="0; url=hiding-options-explainer.html">\n<a href="hiding-options-explainer.html">Camouflage: Hiding Options Explained</a>\n' | git hash-object -w --stdin)

# Build the gh-pages tree: all files live at the branch root (that is what Pages serves).
TREE=$(printf '100644 blob %s\t.nojekyll\n100644 blob %s\thiding-options-embed.html\n100644 blob %s\thiding-options-explainer.html\n100644 blob %s\tindex.html\n100644 blob %s\toembed.json\n' \
  "$NOJEKYLL" "$EMBED" "$FULL" "$INDEX" "$OEMBED" | git mktree)

MSG="${1:-Deploy Pages: update hiding-options explainer}"
PARENT=$(git rev-parse -q --verify gh-pages || true)
if [ -n "$PARENT" ]; then
  COMMIT=$(git commit-tree "$TREE" -p "$PARENT" -m "$MSG")
else
  COMMIT=$(git commit-tree "$TREE" -m "$MSG")
fi
git branch -f gh-pages "$COMMIT"

echo "Built gh-pages commit: $COMMIT"
git ls-tree --name-only gh-pages | sed 's/^/  /'

if [ "${DRY_RUN:-0}" = "1" ]; then
  echo "DRY_RUN=1 -> not pushing. To publish: git push origin gh-pages"
  exit 0
fi

git push origin gh-pages
echo
echo "Pushed. GitHub Pages will rebuild in ~1 min. Verify:"
echo "  https://raj-kumar94.github.io/camouflage-documentation/hiding-options-explainer.html"
echo "  https://raj-kumar94.github.io/camouflage-documentation/hiding-options-embed.html"
