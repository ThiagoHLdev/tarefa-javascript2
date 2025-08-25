const somaMultiplos = require("./multiplos");

test("Soma dos múltiplos de 5 ou 7 abaixo de 20 deve ser 51", () => {
  expect(somaMultiplos(20)).toBe(51); // 5 + 7 + 10 + 14 + 15 = 51
});

test("Soma dos múltiplos de 5 ou 7 abaixo de 1000 deve ser 214216", () => {
  expect(somaMultiplos(1000)).toBe(214216);
});