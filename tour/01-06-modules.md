---
chapter: 기초
title: 모듈
index: 1
section: 6
---

Standard ML에서는 모듈(module)로 여러 정의를 묶을 수 있습니다. 여기서는 구조체(structure)를 정의하는 `structure` 키워드를 사용하여 `fun favouriteNum ()`이라는 정의를 포함하는 `Modules` 모듈을 만듭니다.

이 프로그램은 다른 모듈 세 개, `String`, `Int`, `Random`을 이용합니다.

- `String`을 `open`하면 그 정의가 `Modules` 모듈의 환경(environment)에 들어옵니다. `String`의 `^` 연산자는 두 문자열을 연결합니다.
- `Random`은 `R`이라는 별칭을 부여하여 짧게 사용하면서도 정의를 현재 환경에 모두 노출시키지 않습니다.
- `Int`는 직접 사용합니다.
