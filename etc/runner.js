"use strict";
document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      event.target.closest("textarea, input, button, a, summary, [contenteditable]")) return;
  const id = event.key === "ArrowLeft" ? "prevpage" : event.key === "ArrowRight" ? "nextpage" : null;
  const link = id && document.getElementById(id);
  if (link) location.href = link.href;
});
const codebox = document.getElementById("codebox");
const output = document.getElementById("coderan");
const run = document.getElementById("run-code");
if (run) run.addEventListener("click", async () => {
  if (!window.confirm("코드를 외부 실행 서버(smltour.net)에 전송할까요?")) return;
  run.disabled = true;
  output.textContent = "실행 중…";
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), 10000);
  try {
    const response = await fetch("https://smltour.net/cgi-bin/sml.sh", {
      method: "POST", headers: {"Content-Type": "text/plain"},
      body: codebox.value, signal: abort.signal, credentials: "omit"
    });
    if (!response.ok) throw new Error("HTTP " + response.status);
    output.textContent = await response.text();
  } catch (error) {
    output.textContent = "외부 실행 서버에 연결하지 못했습니다. 복사한 코드를 SOSML 또는 로컬 SML/NJ에서 실행하세요. (" + error.message + ")";
  } finally {
    clearTimeout(timer);
    run.disabled = false;
  }
});
const copy = document.getElementById("copy-code");
if (copy) copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(codebox.value);
    output.textContent = "코드를 복사했습니다.";
  } catch {
    codebox.select();
    output.textContent = "선택한 코드를 직접 복사하세요.";
  }
});
