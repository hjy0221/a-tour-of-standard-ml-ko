---
chapter: 기초
title: 함수
index: 1
section: 4
---

함수는 `fn`으로 정의하고 `val`로 이름을 붙일 수 있습니다. 함수는 인자 하나를 받으며, 커링(currying)을 통해 여러 인자를 받는 것처럼 작성할 수 있습니다.

여러 인자를 받는 함수를 정의하려면 함수를 중첩합니다.

`inc'`는 `add`에 1을 부분 적용(partial application)하여 새 함수를 만듭니다. 이 함수는 `inc`와 동일하게 동작합니다.
