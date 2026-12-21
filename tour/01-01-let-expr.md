---
chapter: 기초
title: let 표현식
index: 1
section: 1
---

Standard ML의 `let` 표현식에서는 유효 범위(scope)가 제한된 선언을 작성할 수 있습니다.

이 표현식 바깥에서는 그 안에서 정의한 이름을 사용할 수 없습니다.

예제의 `lexpr`처럼 let 표현식을 평가한 결과는 `in ... end` 안의 마지막 표현식의 값입니다.
