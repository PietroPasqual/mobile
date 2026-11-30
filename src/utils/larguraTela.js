import { Platform, useWindowDimensions } from 'react-native';

// Largura de um celular padrão. Na web, o app é mostrado dentro de uma
// "moldura de celular" com essa largura (ver App.js), então as telas
// precisam calcular o tamanho dos itens com base nela, e não na tela do PC.
export const LARGURA_CELULAR = 390;

// Retorna a largura útil da tela:
//  - no celular: a largura real da tela
//  - na web (PC): a largura da moldura de celular
export function useLarguraTela() {
  const { width } = useWindowDimensions();
  return Platform.OS === 'web' ? Math.min(width, LARGURA_CELULAR) : width;
}
