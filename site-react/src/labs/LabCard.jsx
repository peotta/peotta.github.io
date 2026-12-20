import { Codes } from '../guias/shared/ui.jsx';

// Cartão de laboratório: número, título, descrição, tópicos e botão de acesso.
// Usado no índice dos laboratórios e na página dos laboratórios Wi-Fi.
export default function LabCard({ id, num, titulo, texto, topicos, href, acao = 'Acessar laboratório', externo = false }) {
  return (
    <article id={id} className="card disc-card">
      <p className="disc-foco">{num}</p>
      <h3>{titulo}</h3>
      <p className="muted">{texto}</p>
      <Codes items={topicos} />
      <p>
        <a
          className="button button-primary button-sm"
          href={href}
          {...(externo ? { target: '_blank', rel: 'noreferrer' } : {})}
        >
          {acao} <span aria-hidden="true">{externo ? '↗' : '→'}</span>
        </a>
      </p>
    </article>
  );
}
