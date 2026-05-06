const person = {
  name: "Rick",
  age: 77,
  country: "US",
};

let clone1 = { ...person }
let clone2 = { ...person }

person.age = 78;
person.country='FR'

let samePerson = person


