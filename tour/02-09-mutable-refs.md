---
chapter: Standard ML 활용
title: 가변 참조
index: 2
section: 9
---

앞에서 설명했듯이 Standard ML의 값은 기본적으로 불변입니다. `val`은 값에 이름을 붙입니다. 이는 SML에서 가장 흔한 방식이며 가변성(mutability)은 비교적 드물게 사용됩니다. 하지만 가변 참조(mutable reference)가 필요한 경우를 위해 SML은 참조 기능을 제공합니다.

`ref`로 참조를 만들고 이름 앞에 `!`를 붙여 참조의 현재 값을 읽으며(역참조, dereferencing) `:=`로 값을 변경할 수 있습니다.

함수는 참조를 매개변수로 받을 수도 있고, 이는 함수의 타입에 나타납니다.
