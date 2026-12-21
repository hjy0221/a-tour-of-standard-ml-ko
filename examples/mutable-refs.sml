val x = ref 10
val y = ref 20

(* 대입도 값을 반환하는 표현식이며, 그 결과는 unit입니다. *)
val _ = x := !x + !y
val _ = !x (* 30 *)

fun ++ (x: int ref) : int = (
    x := !x + 1;
    !x (* x의 새 값을 반환 *)
)

val x = ref 0
val xNewState = ++x (* 1 *)
val xValue = !x (* 1 *)
