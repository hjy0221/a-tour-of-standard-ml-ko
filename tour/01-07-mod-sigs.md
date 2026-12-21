---
chapter: 기초
title: 모듈 시그니처
index: 1
section: 7
---

Standard ML에서 모듈은 기본적으로 모든 내용을 노출합니다. 앞 절에서 `String`을 열었기 때문에 `Modules`의 시그니처(signature) 출력이 매우 길어진 것을 보았을 것입니다. 모듈이 외부로 내보낼 정의는 시그니처로 제어할 수 있습니다.

```sml
(* REPL *)
- use "examples/mod-sigs.sml";
structure Math : sig val e : real end

- Math.e;
- val it = 2.7182 : real
- Math.pi;
stdIn:38.1-38.8 Error: unbound variable or constructor: pi in path Math.pi
```
