type Cat = { meow: () => void };
type Dog = { bark: () => void };
type Bird = { fly: () => void; name: string };

function f(p: Cat | Dog | Bird) {
  if ("meow" in p) {
    p;                      // будет тип Cat
  } else {
    p;                      // будет тип Dog | Bird
  }
  if ("fly" in p) {
    p;                      // будет тип Bird
  }
}

class A { a = 1 }
class B { b = 2 }
function g(x: A | B | null) {
  if (x instanceof A) {
    x;                      // тип A
  } else {
    x;                      // тип B | null
  }
}
