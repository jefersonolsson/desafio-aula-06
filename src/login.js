const usuarios = [
  {
    id: 1,
    nome: "Nome 1",
    email: "nome1@test.com",
    senha: "123",
    expirado: false,
  },
  {
    id: 2,
    nome: "Nome 2",
    email: "nome2@test.com",
    senha: "456",
    expirado: true,
  },
];

export function fazerLogin(email, senha) {
  for (let i = 0; i < usuarios.length; i++) {
    if (usuarios[i].email === email) {
      if (usuarios[i].senha !== senha) {
        return "Senha incorreta";
      }

      if (usuarios[i].expirado === true) {
        return "Renove suas credenciais";
      }

      return "Login realizado com sucesso";
    }
  }

  return "Usuário não encontrado";
}
