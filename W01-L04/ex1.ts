const a = [1, "a", null];                          // а (number | string | null) [], тип расширится до возможных значий
// Причина: вывод типа литерала массива без контекстной типизации — это массив, элементами которого является объединение типов элементов. 1 расширяется до number, "a" — до string, null остаётся null (при strictNullChecks: true).

const b = { id: 1, tags: ["x"] } as const;         // б {readonly id: 1, readonly tags: readonly ["x"]}
// Причина: as const делает свойства объекта readonly, а литералы — литеральными типами; массив ["x"] выводится как readonly ["x"] (readonly tuple).

const c = b.tags[0];                               // в "x"
// Причина: b.tags имеет тип readonly ["x"], доступ по индексу 0 к кортежу даёт тип элемента в этой позиции, то есть литерал "x".

const d: { [key: string]: number } = { x: 1 };
const e = d.zzz;                                   // г number
// Причина: d аннотирован как { [key: string]: number }. При strict: true включён strictNullChecks, но noUncheckedIndexedAccess не входит в strict и по умолчанию равен false. Поэтому доступ по сигнатуре индекса возвращает number, а не number | undefined. Если бы был включён noUncheckedIndexedAccess: true, тип был бы number | undefined.

const f = [1, 2] as const;
const g = f.length;                                // д 2
// Причина: f — это readonly [1, 2] (readonly tuple). Свойство length кортежа имеет тип числового литерала, соответствующего длине, то есть 2, а не number.
