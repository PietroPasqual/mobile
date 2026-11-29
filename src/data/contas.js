// Contas fixas de demonstração do app.
// ATENÇÃO: não há servidor de login. Usuário e senha ficam no código e servem só
// para a atividade. Não usar com dados reais.
export const contas = [
  {
    usuario: 'admin',
    senha: 'admin',
    papel: 'admin',
    nome: 'Administrador',
    tipoConta: 'Administrador',
  },
  {
    usuario: 'Pietro Pasqual',
    senha: '12345678',
    papel: 'cliente',
    nome: 'Pietro Pasqual',
    tipoConta: 'Cliente',
  },
];

// Procura a conta pelo papel escolhido, usuário (sem diferenciar maiúsculas) e senha.
export function encontrarConta(papel, usuario, senha) {
  const usuarioNormalizado = usuario.trim().toLowerCase();
  return (
    contas.find(
      (conta) =>
        conta.papel === papel &&
        conta.usuario.toLowerCase() === usuarioNormalizado &&
        conta.senha === senha
    ) ?? null
  );
}
