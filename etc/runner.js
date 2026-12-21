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
let status = document.getElementById("runner-status");
let stop = document.getElementById("stop-code");
// An old cached HTML page can load the new runner during deployment.
if (run && !stop) {
  stop = document.createElement("button");
  stop.id = "stop-code";
  stop.type = "button";
  stop.textContent = "중단";
  stop.disabled = true;
  run.after(stop);
}
if (run && !status) {
  status = document.createElement("p");
  status.id = "runner-status";
  status.setAttribute("aria-live", "polite");
  output.before(status);
  status.textContent = "이전 페이지가 캐시되어 있을 수 있습니다. 새로고침하면 최신 안내를 볼 수 있습니다.";
}
const script = document.currentScript;
const workerUrl = new URL("sml-worker.js?v=sosml-1.6.11-r2", script.src);
let worker = null;
let timer = null;
function finish(message) {
  if (worker) worker.terminate();
  worker = null;
  clearTimeout(timer);
  output.textContent = message;
  run.disabled = false;
  stop.disabled = true;
}
if (run) {
  const example = codebox.dataset.example;
  if (example === "examples/modules.sml") {
    codebox.value = codebox.value.replace("R.rand (0, 0)", "R.rand ()");
    status.textContent = "브라우저용 예제: SOSML의 Random.rand ()를 사용합니다. 다운로드 파일은 원문과 같은 SML/NJ용 코드입니다.";
  }
  const cmlExamples = ["spawn", "chan", "select", "mailboxes", "ivars", "mvars"];
  if (cmlExamples.some(name => example === "examples/" + name + ".sml")) {
    run.disabled = true;
    status.textContent = "이 예제는 Concurrent ML 전용입니다. 코드를 복사하거나 다운로드하여 로컬 SML/NJ에서 실행하세요.";
  } else {
    run.addEventListener("click", () => {
      if (worker) return;
      run.disabled = true;
      stop.disabled = false;
      output.textContent = "실행 중…";
      try {
        worker = new Worker(workerUrl);
        worker.onmessage = ({data}) => finish(data.text);
        worker.onerror = (event) => finish("SOSML 실행기 오류: " + (event.message || "스크립트를 불러오지 못했습니다.") + " 페이지를 강력 새로고침하거나 로컬 SML/NJ를 이용하세요.");
        timer = setTimeout(() => finish("실행 시간이 5초를 초과하여 중단했습니다."), 5000);
        worker.postMessage(codebox.value);
      } catch (error) {
        finish("실행 오류: " + error.message);
      }
    });
    stop.addEventListener("click", () => { if (worker) finish("실행을 중단했습니다."); });
  }
}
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
