---
chapter: 기초
title: 내장 자료구조
index: 1
section: 3
---

Standard ML에서는 리스트(list), 레코드(record), 튜플(tuple)을 기본적으로 사용할 수 있습니다.

레코드의 필드는 `#field record`로 접근할 수 있습니다.

레코드는 연관 맵(associative map, dictionary)이 아닙니다. 필드 레이블(field label)에는 영숫자 식별자나 0보다 큰 정수를 사용합니다.

튜플은 필드 레이블이 숫자인 레코드의 특수한 경우입니다.
