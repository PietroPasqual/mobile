import { createContext, useContext, useMemo, useState } from 'react';

// Sessão: diz quem está usando o app.
// papel = null (ninguém logado) | 'cliente' | 'admin'
// Cada papel enxerga abas diferentes (ver AppNavigator).
const SessaoContext = createContext(null);

// Senha do modo administrador.
// ATENÇÃO: o app não tem servidor de login. Essa senha fica no código e serve
// só para separar as telas nesta atividade. Não é segurança de verdade.
export const SENHA_ADMIN = 'grao123';

export function SessaoProvider({ children }) {
  const [papel, setPapel] = useState(null);

  const valor = useMemo(() => ({ papel, entrar: setPapel, sair: () => setPapel(null) }), [papel]);

  return <SessaoContext.Provider value={valor}>{children}</SessaoContext.Provider>;
}

export function useSessao() {
  return useContext(SessaoContext);
}
