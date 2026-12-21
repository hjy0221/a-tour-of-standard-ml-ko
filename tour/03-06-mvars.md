---
chapter: Concurrent ML
title: M-변수
index: 3
section: 6
---

M-변수(M-variable)는 I-변수(I-variable)와 비슷하지만 값을 여러 번 기록할 수 있습니다. 이미 채워진 M-변수에 값을 기록하면 오류가 발생하지만, `mvar`에서 값을 꺼내면 내용이 비워집니다. `mGet`으로 내용을 비우지 않고 값을 읽거나, `mTake`로 읽으면서 내용을 비울 수 있습니다.

M-변수도 I-변수와 마찬가지로 이벤트 체계(event framework)와 연동됩니다.
