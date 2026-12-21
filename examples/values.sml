val i = 10
val j : real = 10.0
val k = i

(* i에 값을 더해도 k나 i가 변경되지 않고 새 값만 반환됩니다. *)
val i' = i + 1

(* 새 값을 무시할 수 있지만 i는 변경되지 않습니다. *)
val _ = i + 1

(* print처럼 부수 효과를 일으키는 함수의 반환값을 무시할 때 유용합니다.
 *)
val _ = print "Hello!\n"

(* 이름을 다시 정의할 수 있습니다. *)
val i = 10

val iEqK = i = k (* true *)
