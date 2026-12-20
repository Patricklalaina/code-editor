#!/usr/bin/env bash
# Applies .github/rulesets/protect-main.json to a GitHub repository.
#
# Why a script: repository rules live in GitHub's settings, not in the git
# tree, so a file alone does nothing. This turns the versioned JSON into the
# real rules, and can be re-run any time (it updates the rule if it exists).
#
# Usage:  scripts/protect-main.sh OWNER/REPO [REQUIRED_APPROVALS]
#   REQUIRED_APPROVALS  reviews needed before merging (default 0).
#                       Use 0 when working alone: GitHub does not let you
#                       approve your own pull request, so 1 would block you.
#
# Needs: gh (authenticated, admin rights on the repo) and jq.
set -euo pipefail

REPO="${1:?Usage: $0 OWNER/REPO [REQUIRED_APPROVALS]}"
APPROVALS="${2:-0}"
RULESET_FILE="$(dirname "$0")/../.github/rulesets/protect-main.json"
NAME="$(jq -r .name "$RULESET_FILE")"

# Inject the chosen number of approvals into the pull_request rule.
BODY="$(jq --argjson n "$APPROVALS" \
  '(.rules[] | select(.type == "pull_request") | .parameters.required_approving_review_count) = $n' \
  "$RULESET_FILE")"

# Update the ruleset when it already exists, create it otherwise.
ID="$(gh api "repos/$REPO/rulesets" --jq ".[] | select(.name == \"$NAME\") | .id" | head -n1)"
if [ -n "$ID" ]; then
  echo "Updating ruleset '$NAME' (id $ID) on $REPO…"
  echo "$BODY" | gh api --method PUT "repos/$REPO/rulesets/$ID" --input - --silent
else
  echo "Creating ruleset '$NAME' on $REPO…"
  echo "$BODY" | gh api --method POST "repos/$REPO/rulesets" --input - --silent
fi
echo "Done. main now requires a pull request and a green 'CI passed' check."
