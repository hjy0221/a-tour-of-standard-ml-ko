---
chapter: Concurrent ML
title: I-변수
index: 3
section: 5
---

스레드 안전(thread-safe)한 가변 변수가 필요한 경우가 있습니다. Concurrent ML은 이를 두 종류로 제공합니다.

I-변수(I-variable)인 `ivar`는 비어 있거나 값이 채워져 있는 두 상태 중 하나입니다. 한 번만 값을 기록할 수 있고, 읽기 시 동기화(synchronization)를 제공합니다. 한 번 값을 기록하면 `ivar`는 채워지며, 이후 다시 값을 기록하면 오류가 발생합니다.

아직 값이 들어오지 않았을 수도 있으므로, 비블로킹(nonblocking) 방식으로 옵션 타입(option type)을 반환하는 `iGetPoll` 연산도 제공됩니다.

I-변수는 CML의 이벤트 체계(event framework)와 함께 사용할 수 있습니다. `iGetEvt`를 이용하면 스레드에서 `select`할 수 있는 이벤트 소스(event source)가 됩니다.
