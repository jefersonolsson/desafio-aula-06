import { fazerLogin } from "../src/login.js";
import assert from "node:assert";

describe("Teste de gestão de usuário", function () {
  it("Validar login com sucesso", function () {
    const retornoDaFuncao = fazerLogin("nome1@test.com", "123");

    assert.equal(retornoDaFuncao, "Login realizado com sucesso");
  });
  it("Validar credencial expirada", function () {
    const retornoDaFuncao = fazerLogin("nome2@test.com", "456");

    assert.equal(retornoDaFuncao, "Renove suas credenciais");
  });
  it("Validar usuário não encontrado", function () {
    const retornoDaFuncao = fazerLogin("nome3@test.com", "123");

    assert.equal(retornoDaFuncao, "Usuário não encontrado");
  });
  it("Validar senha incorreta para o usuário encontrado", function () {
    const retornoDaFuncao = fazerLogin("nome1@test.com", "987");

    assert.equal(retornoDaFuncao, "Senha incorreta");
  });
});
