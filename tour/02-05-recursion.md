---
chapter: Standard ML 활용
title: 재귀
index: 2
section: 5
---

Standard ML에서는 반복 대신 재귀를 사용하기를 권장합니다. 예를 들어 숫자 리스트의 합계를 구할 때 재귀를 사용할 수 있습니다. 꼬리 호출 최적화(tail-call optimization)는 꼬리 재귀 함수(tail-recursive function)가 호출마다 스택 공간을 추가로 사용하지 않도록 합니다. 이 예제의 `sum`은 리스트가 충분히 길면 스택 공간이 문제가 될 수 있지만, `sum_iter`는 그런 문제가 없고 명령형 반복문(imperative loop)처럼 실행할 수 있습니다.
