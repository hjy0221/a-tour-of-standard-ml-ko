#!/usr/bin/env bash
# Reproducible retrieval of SOSML release and its corresponding GPL source.
set -euo pipefail
cd "$(dirname "$0")/.."
root="$PWD"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
test "$(git -C .sosml-source rev-parse HEAD)" = ed9509ee7e873fc2427ff0ef51c2c346b9fa032f
(cd "$tmp" && npm pack @sosml/interpreter@1.6.11 --ignore-scripts --silent)
echo "529eb995c1152cc83b05c85c4b9dce23714c4cb077d0f0af669e706113025cebdc768d0b7e6134c5082e3ab0053e61d8987de30cb0fc0df8f72a706b380073e2  $tmp/sosml-interpreter-1.6.11.tgz" | sha512sum -c -
tar -xzf "$tmp/sosml-interpreter-1.6.11.tgz" -C "$tmp"
cp "$tmp/package/build/interpreter.min.js" etc/interpreter.min.js
cp "$tmp/package/LICENSE" etc/sosml-license.txt
cmp etc/sosml-license.txt .sosml-source/LICENSE
mkdir -p "$tmp/corresponding-source/sosml"
git -C .sosml-source archive HEAD | tar -x -C "$tmp/corresponding-source/sosml"
# Capture exact generated version metadata embedded in the published bundle.
node - "$root/etc/interpreter.min.js" "$tmp/corresponding-source/sosml/src/version.ts" <<'NODE'
const fs = require("node:fs");
const metadata = require(process.argv[2]).Version;
fs.writeFileSync(process.argv[3], Object.entries(metadata).map(([key,value]) => "export let " + key + " = " + JSON.stringify(value) + ";").join("\n") + "\n");
NODE
cp etc/sml-worker.js etc/runner.js bin/prepare-sosml.sh bin/verify-browser.cjs .github/workflows/pages.yml THIRD_PARTY.md "$tmp/corresponding-source/"
cp etc/sosml-license.txt "$tmp/corresponding-source/LICENSE"
tar -czf etc/sosml-source.tar.gz -C "$tmp/corresponding-source" .
