import { useState } from 'react';
import { CABECALHOS, QUESTOES } from './avaliacoes.js';

// Ordem de exibição das alternativas: fixa por questão (igual na pré-renderização e no navegador)
// e com a resposta certa distribuída entre as posições. O valor gravado continua sendo o índice original.
const POSICOES = [2, 0, 3, 1, 3, 2, 0, 1, 2, 3];
const DESLOCAMENTO = { m1: 0, m2: 3, m3: 5, m4: 7 };

function ordem(modulo, i, total, certa) {
  const alvo = POSICOES[(i + DESLOCAMENTO[modulo]) % POSICOES.length] % total;
  const indices = Array.from({ length: total }, (_, j) => j).filter((j) => j !== certa);
  indices.splice(alvo, 0, certa);
  return indices;
}

// Avaliação objetiva de um módulo. A nota fica no navegador (localStorage), como na página original.
export default function Avaliacao({ modulo, onNota }) {
  const questoes = QUESTOES[modulo];
  const cab = CABECALHOS[modulo];
  const [respostas, setRespostas] = useState({});
  const [resultado, setResultado] = useState(null);

  const [faltam, setFaltam] = useState([]);

  const responder = (i, j) => {
    setRespostas((r) => ({ ...r, [i]: j }));
    setFaltam([]);
    setResultado(null);
  };

  const corrigir = () => {
    const vazias = questoes.map((_, i) => i).filter((i) => respostas[i] === undefined);
    setFaltam(vazias);
    if (vazias.length) {
      setResultado(null);
      return;
    }
    const ok = questoes.filter((q, i) => respostas[i] === q[2]).length;
    const pct = Math.round((ok / questoes.length) * 100);
    try {
      localStorage.setItem(`linux-course-${modulo}`, String(pct));
    } catch {
      /* armazenamento indisponível: mostra o resultado mesmo assim */
    }
    setResultado({ ok, pct });
    onNota(modulo, pct);
  };

  return (
    <div className="curso-avaliacao" id={`quiz-${modulo}`}>
      <h3>{cab.titulo}</h3>
      <p>{cab.texto}</p>
      {questoes.map(([enunciado, alternativas, certa], i) => (
        <fieldset key={i} className="curso-questao">
          <legend>
            {i + 1}. {enunciado}
          </legend>
          {ordem(modulo, i, alternativas.length, certa).map((j) => (
            <label key={j}>
              <input
                type="radio"
                name={`${modulo}-${i}`}
                value={j}
                checked={respostas[i] === j}
                onChange={() => responder(i, j)}
              />{' '}
              {alternativas[j]}
            </label>
          ))}
          {resultado && (
            <p className={`curso-retorno ${respostas[i] === certa ? 'is-ok' : 'is-erro'}`}>
              {respostas[i] === certa ? 'Resposta certa.' : 'Resposta errada: revise este ponto e tente de novo.'}
            </p>
          )}
        </fieldset>
      ))}
      <button type="button" className="button button-primary" onClick={corrigir}>
        Corrigir avaliação
      </button>
      <p className={`curso-resultado${resultado ? (resultado.pct >= 70 ? ' is-ok' : ' is-erro') : faltam.length ? ' is-erro' : ''}`} aria-live="polite">
        {faltam.length > 0 &&
          `Responda todas as questões antes de corrigir. Sem resposta: ${faltam.map((i) => i + 1).join(', ')}.`}
        {resultado &&
          `Resultado: ${resultado.ok}/${questoes.length} (${resultado.pct}%). ${resultado.pct >= 70 ? 'Aprovado.' : 'Revisar o módulo antes de avançar.'}`}
      </p>
    </div>
  );
}
