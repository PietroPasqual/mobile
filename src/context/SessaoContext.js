import { createContext, useContext, useMemo, useState } from 'react';

// Sessão: guarda a conta que entrou (ou null, se ninguém entrou).
// papel = null | 'cliente' | 'admin' — cada papel enxerga abas diferentes (ver AppNavigator).
const SessaoContext = createContext(null);

export function SessaoProvider({ children }) {
  const [conta, setConta] = useState(null);

  const valor = useMemo(
    () => ({
      conta,
      papel: conta ? conta.papel : null,
      entrar: setConta,
      sair: () => setConta(null),
    }),
    [conta]
  );

  return <SessaoContext.Provider value={valor}>{children}</SessaoContext.Provider>;
}

export function useSessao() {
  return useContext(SessaoContext);
}
