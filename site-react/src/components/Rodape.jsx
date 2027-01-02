// Partes do rodapé comuns a todas as páginas React. Fica fora de Sections.jsx para as
// páginas internas não carregarem os dados da página inicial.
import { useEffect, useState } from 'react';

// Comeca igual ao HTML pre-renderizado e atualiza depois de montar (a hidratacao nao troca o texto sozinha).
export function Ano() {
  const [ano, setAno] = useState(__ANO_BUILD__);
  useEffect(() => setAno(new Date().getFullYear()), []);
  return <span>{ano}</span>;
}

// Linha do rodapé de todas as páginas React (a mesma em pt, en e es).
export const FOOTER_TEXT = 'Prof. Dr. Laerte Peotta de Melo - Universidade de Brasília (UnB) - Departamento de Engenharia Elétrica.';
