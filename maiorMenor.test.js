const indicesMaiorMenor = require("./maiorMenor");

test("Maior em [10,5,22,7,1,30,15] deve estar no índice 5", () => {
  expect(indicesMaiorMenor([10, 5, 22, 7, 1, 30, 15]).indiceMaior).toBe(5);
});

test("Menor em [10,5,22,7,1,30,15] deve estar no índice 4", () => {
  expect(indicesMaiorMenor([10, 5, 22, 7, 1, 30, 15]).indiceMenor).toBe(4);
});