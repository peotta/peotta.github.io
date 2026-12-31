import { useEffect, useRef, useState } from 'react';
import { Card } from '../shared/ui.jsx';

const MODULOS = [
  ['m1', 'Módulo 1 - Fundamentos'],
  ['m2', 'Módulo 2 - Administração'],
  ['m3', 'Módulo 3 - Redes'],
  ['m4', 'Módulo 4 - Segurança'],
];

const CHAVE_SESSAO = 'linux-course-user';

function lerSessao() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE_SESSAO) || 'null');
  } catch {
    return null;
  }
}

function IconeGitHub() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

// Identificação do aluno: guarda neste navegador o usuário do GitHub (consultado na API pública). Não é autenticação.
function SessaoAluno() {
  const [sessao, setSessao] = useState(null);
  const [usuario, setUsuario] = useState('');
  const [erro, setErro] = useState('');
  const [verificando, setVerificando] = useState(false);
  const dialogo = useRef(null);

  useEffect(() => setSessao(lerSessao()), []);

  const abrir = () => {
    setErro('');
    dialogo.current?.showModal();
  };

  const entrar = async (e) => {
    e.preventDefault();
    const login = usuario.trim().replace(/^@/, '');
    if (!login) {
      setErro('Digite seu usuário do GitHub.');
      return;
    }
    setErro('');
    setVerificando(true);
    try {
      const res = await fetch(`https://api.github.com/users/${encodeURIComponent(login)}`);
      if (res.status === 404) throw new Error('Usuário não encontrado no GitHub.');
      if (!res.ok) throw new Error('Erro ao consultar a API do GitHub. Tente novamente.');
      const d = await res.json();
      const nova = { login: d.login, name: d.name || d.login, avatar: d.avatar_url, bio: d.bio || '', since: Date.now() };
      localStorage.setItem(CHAVE_SESSAO, JSON.stringify(nova));
      setSessao(nova);
      dialogo.current?.close();
    } catch (err) {
      setErro(err.message);
    } finally {
      setVerificando(false);
    }
  };

  const sair = () => {
    localStorage.removeItem(CHAVE_SESSAO);
    setSessao(null);
  };

  return (
    <Card title="Identificação do aluno">
      {sessao ? (
        <div className="curso-sessao">
          <div className="curso-perfil">
            <img src={sessao.avatar} width="56" height="56" alt={`Avatar de @${sessao.login} no GitHub`} />
            <div>
              <p className="curso-perfil-nome">{sessao.name}</p>
              <p className="curso-perfil-login">@{sessao.login}</p>
              {sessao.bio && <p className="curso-perfil-bio">{sessao.bio}</p>}
            </div>
          </div>
          <p className="curso-sessao-ativa">
            <strong>✓ Identificado</strong> desde{' '}
            {new Date(sessao.since).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })}
          </p>
          <div className="hero-actions">
            <a className="button button-ghost button-sm" href={`https://github.com/${sessao.login}`} target="_blank" rel="noreferrer">
              <IconeGitHub /> Ver perfil
            </a>
            <button type="button" className="button button-ghost button-sm curso-sair" onClick={sair}>
              Remover identificação
            </button>
          </div>
        </div>
      ) : (
        <>
          <p className="curso-ajuda">
            Informe seu usuário do GitHub para identificar este painel com seu nome e foto. É opcional e não é um login: o progresso
            fica salvo só neste navegador.
          </p>
          <button type="button" className="button button-primary curso-entrar" onClick={abrir}>
            <IconeGitHub /> Informar usuário do GitHub
          </button>
        </>
      )}

      <dialog
        ref={dialogo}
        className="curso-dialogo"
        aria-labelledby="gh-titulo"
        onClick={(e) => e.target === dialogo.current && dialogo.current.close()}
      >
        <form onSubmit={entrar}>
          <h3 id="gh-titulo">
            <IconeGitHub /> Usuário do GitHub
          </h3>
          <p>
            Digite seu <strong>usuário do GitHub</strong>. O site consulta a API pública do GitHub só para confirmar que o usuário existe e
            mostrar nome e foto.
          </p>
          <label htmlFor="gh-input">Usuário do GitHub</label>
          <input id="gh-input" type="text" placeholder="seu-usuario" value={usuario} onChange={(e) => setUsuario(e.target.value)} autoFocus />
          <p className="curso-erro" role="alert">
            {erro}
          </p>
          <div className="hero-actions">
            <button type="submit" className="button button-primary" disabled={verificando}>
              {verificando ? 'Verificando...' : 'Verificar e salvar'}
            </button>
            <button type="button" className="button button-ghost" onClick={() => dialogo.current?.close()}>
              Cancelar
            </button>
          </div>
          <p className="curso-ajuda">Nenhuma senha ou token é solicitado, e a identidade não é comprovada.</p>
        </form>
      </dialog>
    </Card>
  );
}

export default function Painel({ notas }) {
  return (
    <div className="g2">
      <Card title="Progresso por módulo">
        {MODULOS.map(([m, rotulo]) => (
          <div key={m} className="curso-progresso">
            <p id={`p-${m}-rotulo`}>
              {rotulo} <span>{notas[m]}%</span>
            </p>
            <div className="progress" role="progressbar" aria-labelledby={`p-${m}-rotulo`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={notas[m]}>
              <span style={{ width: `${Math.min(notas[m], 100)}%` }} />
            </div>
          </div>
        ))}
      </Card>
      <SessaoAluno />
    </div>
  );
}
