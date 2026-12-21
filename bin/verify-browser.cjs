// Exercise the actual worker script with the distributed SOSML bundle.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.resolve(__dirname, "..");
const interpreter = require(path.join(root, "etc/interpreter.min.js"));
let response;
const context = vm.createContext({
  self: { postMessage: result => { response = result; } },
  importScripts: name => { assert.equal(name, "interpreter.min.js?v=1.6.11"); },
  Interpreter: interpreter
});
vm.runInContext(fs.readFileSync(path.join(root, "etc/sml-worker.js"), "utf8"), context);
function run(code) {
  response = undefined;
  context.self.onmessage({ data: code });
  assert.ok(response);
  return response;
}
const excluded = new Set(["chan", "spawn", "select", "mailboxes", "ivars", "mvars", "inf"]);
let count = 0;
for (const file of fs.readdirSync(path.join(root, "examples")).filter(f => f.endsWith(".sml"))) {
  const name = file.slice(0, -4);
  if (excluded.has(name)) continue;
  let code = fs.readFileSync(path.join(root, "examples", file), "utf8");
  if (name === "modules") code = code.replace("R.rand (0, 0)", "R.rand ()") + "\n;\nval _ = Modules.favouriteNum ();";
  const result = run(code);
  assert.equal(result.ok, true, file + ": " + result.text);
  if (name === "modules") assert.match(result.text, /My favourite number is/);
  console.log("PASS", file);
  count++;
}
assert.equal(count, 23);
assert.match(run('val _ = print "hello";').text, /hello/);
assert.match(run("val x = 2 + 3;").text, /x = 5/);
assert.equal(run("val x = true + 1;").ok, false);
assert.equal(run("val _ = raise Fail \"test\";").ok, false);
assert.equal(run("val x = 1;").ok, true);
assert.equal(run("val y = x;").ok, false);
console.log("PASS output, evaluation/type errors, fresh state");
