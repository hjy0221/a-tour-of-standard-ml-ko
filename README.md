# Standard ML 입문

Alex Alegre의 [A Tour of Standard ML](https://github.com/Saityi/a-tour-of-standard-ml)을 한국어로 옮긴 무료 입문 교재입니다. 값과 함수, 재귀 자료구조, 패턴 매칭, 모듈 시스템부터 Concurrent ML까지 예제로 학습합니다.

- [첫 절부터 읽기](tour/welcome.md) · [실습 예제](examples/)
- [웹 교재 (GitHub Pages)](https://hjy0221.github.io/a-tour-of-standard-ml-ko/) — 배포 상태는 [Actions](https://github.com/hjy0221/a-tour-of-standard-ml-ko/actions)에서 확인할 수 있습니다.
- [영어 원문](https://saityi.github.io/sml-tour/)

함수형 자료구조 학습을 준비하는 독자라면 1장과 2장을 먼저 읽으세요. 이 교재는 지연 평가나 서스펜션을 별도로 다루지 않습니다.

## 목차

### 0. 시작하기

- [0.0 환영합니다](tour/welcome.md)
- [0.1 환경 설정](tour/00-01-setup.md)

### 1. 기초

- [1.0 값](tour/01-00-values.md)
- [1.1 let 표현식](tour/01-01-let-expr.md)
- [1.2 기본 데이터 타입](tour/01-02-basic-data-types.md)
- [1.3 내장 자료구조](tour/01-03-data-structures.md)
- [1.4 함수](tour/01-04-functions.md)
- [1.5 함수 정의 즐기기](tour/01-05-fun.md)
- [1.6 모듈](tour/01-06-modules.md)
- [1.7 모듈 시그니처](tour/01-07-mod-sigs.md)
- [1.8 시그니처 (계속)](tour/01-08-signatures.md)
- [1.9 펑터](tour/01-09-functors.md)
- [1.10 데이터 타입 정의](tour/01-10-new-data-types.md)
- [1.11 재귀 타입](tour/01-11-recursive-datatypes.md)

### 2. Standard ML 활용

- [2.0 패턴 매칭](tour/02-00-pattern-matching.md)
- [2.1 패턴의 완전성 검사](tour/02-01-exhaustive.md)
- [2.2 값 분해](tour/02-02-deconstr.md)
- [2.3 함수에서 패턴 매칭](tour/02-03-pattern-fun.md)
- [2.4 조건 표현식](tour/02-04-cond-expr.md)
- [2.5 재귀](tour/02-05-recursion.md)
- [2.6 고차 함수](tour/02-06-hofs.md)
- [2.7 무한 반복](tour/02-07-inf.md)
- [2.8 부수 효과를 위한 표현식 연결](tour/02-08-chaining.md)
- [2.9 가변 참조](tour/02-09-mutable-refs.md)
- [2.10 while 반복문](tour/02-10-while.md)

### 3. Concurrent ML

- [3.0 Concurrent ML 소개](tour/03-00-cml-intro.md)
- [3.1 경량 스레드 생성](tour/03-01-spawn.md)
- [3.2 채널](tour/03-02-chan.md)
- [3.3 이벤트 선택](tour/03-03-select.md)
- [3.4 메일박스](tour/03-04-mailboxes.md)
- [3.5 I-변수](tour/03-05-ivars.md)
- [3.6 M-변수](tour/03-06-mvars.md)

## 실습

[SML/NJ](https://www.smlnj.org/)를 설치하고 저장소 루트에서 `sml`을 실행한 다음 예를 들어 `use "examples/recursion.sml";`을 입력합니다. Concurrent ML 및 Random 모듈 예제는 해당 라이브러리를 불러와야 합니다. 환경 설정과 3장 첫 절을 참고하세요.

웹 교재의 실행 버튼은 SOSML 1.6.11을 브라우저 Worker에서 실행합니다. 코드가 실행 서버로 전송되지 않고, 매 실행마다 환경이 초기화되며 5초 후 자동 중단됩니다. 중단 버튼으로도 멈출 수 있습니다. Concurrent ML 예제는 로컬 SML/NJ가 필요합니다. 모듈 예제는 브라우저에서만 `Random.rand ()`로 조정합니다. SOSML의 펑터는 실험적이고 `withtype`, 일부 Basis Library 및 `use`/`CM.make`는 지원되지 않습니다.

## 번역 및 기여

원문 32개 절 전체 한국어 번역 초안입니다. 기술적 오류나 번역 개선 제안은 [이슈](https://github.com/hjy0221/a-tour-of-standard-ml-ko/issues) 또는 PR로 남겨 주세요. AI를 활용해 번역했으며 추가 감수가 필요할 수 있습니다.

## 저작권

원저자 Alex Alegre (2019). 원문 및 예제는 [MIT 라이선스](LICENSE)에 따라 배포됩니다. 원본 저작권과 라이선스 고지를 유지합니다. 이 저장소는 독립 한국어 번역판이며 원저자의 공식 번역이 아닙니다. 브라우저 SOSML 실행기는 GPL-3.0으로 별도 제공하며, 교재는 기존 MIT를 유지합니다. [제3자 고지 및 검증 범위](THIRD_PARTY.md)를 참고하세요.
