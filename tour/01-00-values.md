---
chapter: 기초
title: 값
index: 1
section: 0
---

`val` 키워드로 값에 이름을 붙일 수 있습니다. 타입을 명시할 수도 있지만, 타입 추론(type inference)이 가능하므로 반드시 명시할 필요는 없습니다.

Standard ML의 값은 불변(immutable)입니다. 다만 이름을 다시 정의하여 기존 이름에 새 값을 바인딩(binding)할 수 있습니다.

동등성 비교에는 등호 `=`를 사용합니다.

`use "examples/values.sml"`을 실행하면 낯선 출력이 나타날 수 있습니다.

```sml
val i = <hidden-value> : int
```

이것은 무엇일까요? 같은 유효 범위(scope)에서 `i`를 다시 정의했기 때문에 인터프리터는 원래 값이 한 번 정의되었지만 새 바인딩에 가려지는 현상(shadowing) 때문에 더 이상 해당 이름으로 접근할 수 없다는 사실을 `<hidden-value>`로 표시합니다.
