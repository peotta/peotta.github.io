import { useState } from 'react';
import { CABECALHOS, QUESTOES } from './avaliacoes.js';

// Avaliação objetiva de um módulo. A nota fica no navegador (localStorage), como na página original.
export default function Avaliacao({ modulo, onNota }) {
  const questoes = QUESTOES[modulo];
  const cab = CABECALHOS[modulo];
  const [respostas, setRespostas] = useState({});
  const [resultado, setResultado] = useState(null);

  const corrigir = () => {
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
      {questoes.map(([enunciado, alternativas], i) => (
        <fieldset key={i} className="curso-questao">
          <legend>
            {i + 1}. {enunciado}
          </legend>
          {alternativas.map((a, j) => (
            <label key={j}>
              <input
                type="radio"
                name={`${modulo}-${i}`}
                value={j}
                checked={respostas[i] === j}
                onChange={() => setRespostas((r) => ({ ...r, [i]: j }))}
              />{' '}
              {a}
            </label>
          ))}
        </fieldset>
      ))}
      <button type="button" className="button button-primary" onClick={corrigir}>
        Corrigir avaliação
      </button>
      <p className={`curso-resultado${resultado ? (resultado.pct >= 70 ? ' is-ok' : ' is-erro') : ''}`} aria-live="polite">
        {resultado &&
          `Resultado: ${resultado.ok}/${questoes.length} (${resultado.pct}%). ${resultado.pct >= 70 ? 'Aprovado.' : 'Revisar o módulo antes de avançar.'}`}
      </p>
    </div>
  );
}
