import { GuideSection } from '../guias/shared/ui.jsx';
import { CONSULTA } from './cisco.js';

// Blocos gerados das páginas Cisco: ficha do exame, domínios, resumo das práticas e cronograma.
// As semanas vêm de conteudo/<chave>.html (seções com id começando por "semana-").

const texto = (s) =>
  s
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

// Dados de cada semana tirados do HTML: número, tema, carga (h) e prática.
export function dadosDaSemana(secao) {
  const numero = Number(secao.rotulo.match(/^Semana (\d+)/)[1]);
  const tema = secao.rotulo.replace(/^Semana \d+ - /, '');
  const tabela = secao.html.match(/<table[\s\S]*?<\/table>/)?.[0] || '';
  const linhas = tabela.match(/<tr[\s\S]*?<\/tr>/g) || [];
  const total = linhas.find((l) => /Total semanal/.test(l));
  let carga = null;
  if (total) carga = Number(texto(total).match(/(\d+)h/)?.[1]) || null;
  else {
    const horas = linhas.map((l) => texto(l).match(/(\d+)h$/)).filter(Boolean);
    if (horas.length) carga = horas.reduce((soma, h) => soma + Number(h[1]), 0);
  }
  const pos = secao.html.indexOf('Prática da semana</h3>');
  let pratica = null;
  if (pos >= 0) {
    const resto = secao.html.slice(pos + 'Prática da semana</h3>'.length).split(/<h3[\s>]/)[0];
    const nome = resto.match(/^\s*<h4[^>]*>([\s\S]*?)<\/h4>/)?.[1];
    const primeiro = resto.match(/<(p|pre)[^>]*>([\s\S]*?)<\/\1>\s*(<[uo]l[\s\S]*?<\/[uo]l>)?/);
    // de um bloco <pre> (diagrama, roteiro) basta a primeira linha
    let resumo = !primeiro ? '' : primeiro[1] === 'pre' ? texto(primeiro[2].split('\n')[0]) : texto(primeiro[2]);
    if (primeiro?.[1] === 'pre' && primeiro[2].includes('\n')) resumo += ' (...)';
    // "Montar uma rede com:" seguido de lista: o resumo leva os itens da lista
    if (primeiro?.[3] && resumo.endsWith(':')) {
      const itens = (primeiro[3].match(/<li[^>]*>([\s\S]*?)<\/li>/g) || []).map((li) => texto(li).replace(/[;.]$/, ''));
      resumo = `${resumo} ${itens.join('; ')}.`;
    }
    pratica = { nome: nome ? texto(nome) : null, resumo };
  }
  return { id: secao.id, numero, tema, carga, pratica };
}

const LinkSemanas = ({ numeros, semanas }) =>
  numeros.map((n, i) => {
    const s = semanas.find((x) => x.numero === n);
    return (
      <span key={n}>
        {i > 0 && ', '}
        <a href={`#${s.id}`}>{n}</a>
      </span>
    );
  });

export function Fontes({ fontes, consulta = CONSULTA }) {
  return (
    <p className="cert-fonte">
      Fonte: {fontes.map(([rotulo, url], i) => (
        <span key={url}>
          {i > 0 && '; '}
          <a href={url} target="_blank" rel="noreferrer">
            {rotulo}
          </a>
        </span>
      ))}{' '}
      (consulta em {consulta}).
    </p>
  );
}

export function FichaExame({ cisco, kicker }) {
  return (
    <GuideSection id="ficha-do-exame" title="Ficha do exame" kicker={kicker}>
      <div className="cert-conteudo">
        <dl className="cert-ficha">
          {cisco.ficha.map(([rotulo, valor]) => (
            <div key={rotulo}>
              <dt>{rotulo}</dt>
              <dd>{valor}</dd>
            </div>
          ))}
        </dl>
        {cisco.avisoFicha && <p className="callout warning" dangerouslySetInnerHTML={{ __html: cisco.avisoFicha }} />}
        <Fontes fontes={cisco.fontes} consulta={cisco.consulta} />
      </div>
    </GuideSection>
  );
}

export function Dominios({ cisco, secao, semanas, kicker }) {
  const comPeso = cisco.dominios.some((d) => d.peso);
  const intro = secao.html.replace(/<table[\s\S]*?<\/table>/g, '').trim();
  return (
    <GuideSection id={secao.id} title={<span dangerouslySetInnerHTML={{ __html: secao.titulo }} />} kicker={kicker}>
      <div className="cert-conteudo">
        {intro && <div dangerouslySetInnerHTML={{ __html: intro }} />}
        <table>
          <thead>
            <tr>
              <th>Domínio</th>
              {comPeso && <th>Peso no exame</th>}
              <th>Foco de estudo</th>
              <th>Prioridade</th>
              <th>Semanas do plano</th>
            </tr>
          </thead>
          <tbody>
            {cisco.dominios.map((d) => (
              <tr key={d.nome}>
                <td>
                  <strong>{d.nome}</strong>
                </td>
                {comPeso && <td>{d.peso}</td>}
                <td>{d.foco}</td>
                <td>{d.prioridade}</td>
                <td>
                  <LinkSemanas numeros={d.semanas} semanas={semanas} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>{cisco.revisao}</p>
        {cisco.semPeso && <p className="callout">{cisco.semPeso}</p>}
        <Fontes fontes={[cisco.fonteDominios]} consulta={cisco.consulta} />
      </div>
    </GuideSection>
  );
}

export function Praticas({ semanas, kicker }) {
  const comPratica = semanas.filter((s) => s.pratica);
  return (
    <GuideSection id="praticas" title="Práticas semana a semana" kicker={kicker}>
      <div className="cert-conteudo">
        <p>Resumo das atividades práticas do plano. O número da semana leva ao roteiro completo.</p>
        <table>
          <thead>
            <tr>
              <th>Semana</th>
              <th>Prática</th>
            </tr>
          </thead>
          <tbody>
            {comPratica.map((s) => (
              <tr key={s.id}>
                <td>
                  <a href={`#${s.id}`}>{s.numero}</a>
                </td>
                <td>
                  {s.pratica.nome && <strong>{s.pratica.nome}: </strong>}
                  {s.pratica.resumo}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GuideSection>
  );
}

export function Cronograma({ id, titulo, semanas, fases, kicker }) {
  const comCarga = semanas.every((s) => s.carga);
  const total = comCarga ? semanas.reduce((soma, s) => soma + s.carga, 0) : 0;
  const fase = (n) => fases.find((f) => f.semanas.includes(n))?.nome;
  return (
    <GuideSection id={id} title={titulo} kicker={kicker}>
      <div className="cert-conteudo">
        <table>
          <thead>
            <tr>
              <th>Semana</th>
              <th>Tema principal</th>
              <th>Fase</th>
              {comCarga && <th>Carga</th>}
            </tr>
          </thead>
          <tbody>
            {semanas.map((s) => (
              <tr key={s.id}>
                <td>
                  <a href={`#${s.id}`}>{s.numero}</a>
                </td>
                <td>{s.tema}</td>
                <td>{fase(s.numero)}</td>
                {comCarga && <td>{`${s.carga}h`}</td>}
              </tr>
            ))}
            {comCarga && (
              <tr>
                <td>
                  <strong>Total</strong>
                </td>
                <td colSpan={2}>Plano completo</td>
                <td>
                  <strong>{`${total}h`}</strong>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </GuideSection>
  );
}
