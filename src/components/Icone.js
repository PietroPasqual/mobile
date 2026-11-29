import { Ionicons } from '@expo/vector-icons';
import { cores } from '../theme/colors';

// Ícone vetorial padrão do app (Ionicons). Usar nomes do Ionicons, ex.: "cafe-outline".
// Props:
//  - nome: nome do ícone
//  - tamanho: tamanho em pixels (padrão 24)
//  - cor: cor do ícone (padrão marrom do app)
export default function Icone({ nome, tamanho = 24, cor = cores.primaria }) {
  return <Ionicons name={nome} size={tamanho} color={cor} />;
}
