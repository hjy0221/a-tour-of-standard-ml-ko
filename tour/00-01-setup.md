---
chapter: 시작하기
title: 환경 설정
index: 0
section: 1
---

### [실험적 기능] 페이지 내 컴파일러

로컬에 SML/NJ를 설치하면 더 편리하게 실습할 수 있지만, 페이지에서도 코드 예제를 실행할 수 있도록 원문은 외부 실행 서버를 제공합니다. 원문 실행기는 다음 라이브러리를 미리 불러옵니다.

- 표준 라이브러리인 [Basis](https://smlfamily.github.io/Basis/overview.html)
- [SML/NJ 라이브러리](https://www.smlnj.org/doc/smlnj-lib/)
- [Concurrent ML](http://cml.cs.uchicago.edu/pages/refman.html)

번역판 참고: 한국어판에서는 원문의 외부 서버 대신 브라우저에서 SOSML을 직접 실행합니다. 코드가 실행 서버로 전송되지 않으며, 5초 후 자동 중단됩니다. SML/NJ 전용 라이브러리 및 Concurrent ML은 지원하지 않으므로 해당 예제는 로컬에서 실행하세요. SOSML의 일부 표준 라이브러리와 펑터에도 제한이 있습니다. 문제는 [이슈 트래커](https://github.com/hjy0221/a-tour-of-standard-ml-ko/issues)에 알려 주세요.

### 로컬에서 예제를 실행하기 위한 준비

- [Standard ML of New Jersey 설치](https://www.smlnj.org/)
  - SML/NJ는 이 교재의 예제에서 사용하는 대화형 컴파일 관리자(Compilation Manager, CM)와 대화형 실행 환경(REPL, Read–Eval–Print Loop)을 제공합니다.
  - 표준 라이브러리인 SML Basis Library의 구현도 함께 설치됩니다.
- 자신의 시스템에 맞게 SML/NJ를 PATH에 추가합니다.
- [저장소](https://github.com/hjy0221/a-tour-of-standard-ml-ko/)를 복제하고 예제로 학습을 시작합니다.

```text
$ git clone https://github.com/hjy0221/a-tour-of-standard-ml-ko.git
$ cd a-tour-of-standard-ml-ko
$ sml
Standard ML of New Jersey v110.97 [built: Wed Apr 22 09:39:44 2020]
- (* SML 안에서도 디렉터리를 변경할 수 있습니다 *);
- OS.File.chDir("./examples");
val it = () : unit
- use "setup.sml";
[opening setup.sml]
Hello, world!
```

REPL 예제는 읽기 쉽게 일부 정리되어 있으므로 실제 REPL의 출력은 조금 다를 수 있습니다.
