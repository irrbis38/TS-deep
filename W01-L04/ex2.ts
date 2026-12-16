interface Opts { name: string; retries?: number }
const o1: Opts = { name: "a" };                        // строка 1. Нет, т.к. retries необязательный параметр
const o2: Opts = { name: "a", retries: undefined };    // строка 2. Нет, т.к. для retries допустимо значение undefined
// Причина: при strict: true включён strictNullChecks, но для необязательного свойства (?) тип фактически number | undefined — явная передача undefined разрешена (в отличие от exactOptionalPropertyTypes: true, который не входит в strict и по умолчанию false).

const o3: Opts = { name: "a", retry: 3 };              // строка 3. Да, т.к. избыточное свойство retry (опечатка вместо retries) в свежесозданном объектном литерале, присваиваемом переменной с явным типом Opts.

function run(o: Opts) {
  const r: number = o.retries;                         // строка 4. Да, т.к. o.retries имеет тип number | undefined (из-за ? и включённого strictNullChecks), а переменная r аннотирована как number. Присваивание number | undefined в number запрещено.
}
run({ name: "a", extra: 1 });                          // строка 5. Да, т.к. свежесозданный объектный литерал, проверяется на избыточные свойства относительно параметра Opts; extra отсутствует в Opts

const raw = { name: "a", extra: 1 };
run(raw);                                              // строка 6. Нет, т.к. проверяются только свежесозданные литералы.
