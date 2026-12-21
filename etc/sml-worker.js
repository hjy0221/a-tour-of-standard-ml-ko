// SPDX-License-Identifier: GPL-3.0-only
// SOSML integration; engine copyright belongs to the SOSML Developers.
"use strict";
importScripts("interpreter.min.js?v=1.6.11");
self.onmessage = ({data: code}) => {
  try {
    const initial = Interpreter.getFirstState();
    // Append a terminator on a new line; existing semicolons are accepted.
    const result = Interpreter.interpret(code + "\n;", initial);
    const printed = result.warnings.filter(w => w.type === -2).map(w => w.message).join("");
    const diagnostics = result.warnings.filter(w => w.type !== -2).map(w => "경고: " + w.message).join("\n");
    const bindings = result.evaluationErrored ? "" : result.state.toString({stopId: initial.id + 1});
    const error = result.evaluationErrored ? "실행 예외: " + String(result.error) : "";
    const text = [printed, bindings, diagnostics, error].filter(Boolean).join("\n");
    self.postMessage({ok: !result.evaluationErrored, text: text || "실행 완료 (출력 없음)"});
  } catch (error) {
    self.postMessage({ok: false, text: "SML 오류: " + String(error)});
  }
};
