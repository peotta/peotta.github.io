import{d as e,f as t,i as n}from"./tema-escuro-D4TWpLPy.js";import{n as r,s as i,u as a}from"./theme-unb-guia-C80q8fTi.js";var o=e(),s=t(),c=n(),l=[[`m1`,`Módulo 1 - Fundamentos`],[`m2`,`Módulo 2 - Administração`],[`m3`,`Módulo 3 - Redes`],[`m4`,`Módulo 4 - Segurança`]],u=`linux-course-user`;function d(){try{return JSON.parse(localStorage.getItem(u)||`null`)}catch{return null}}function f(){return(0,c.jsx)(`svg`,{width:`18`,height:`18`,viewBox:`0 0 24 24`,fill:`currentColor`,"aria-hidden":`true`,children:(0,c.jsx)(`path`,{d:`M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z`})})}function p(){let[e,t]=(0,s.useState)(null),[n,i]=(0,s.useState)(``),[a,o]=(0,s.useState)(``),[l,p]=(0,s.useState)(!1),m=(0,s.useRef)(null);return(0,s.useEffect)(()=>t(d()),[]),(0,c.jsxs)(r,{title:`Identificação do aluno`,children:[e?(0,c.jsxs)(`div`,{className:`curso-sessao`,children:[(0,c.jsxs)(`div`,{className:`curso-perfil`,children:[(0,c.jsx)(`img`,{src:e.avatar,width:`56`,height:`56`,alt:`Avatar de @${e.login} no GitHub`}),(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`p`,{className:`curso-perfil-nome`,children:e.name}),(0,c.jsxs)(`p`,{className:`curso-perfil-login`,children:[`@`,e.login]}),e.bio&&(0,c.jsx)(`p`,{className:`curso-perfil-bio`,children:e.bio})]})]}),(0,c.jsxs)(`p`,{className:`curso-sessao-ativa`,children:[(0,c.jsx)(`strong`,{children:`✓ Identificado`}),` desde`,` `,new Date(e.since).toLocaleDateString(`pt-BR`,{day:`2-digit`,month:`short`,year:`numeric`})]}),(0,c.jsxs)(`div`,{className:`hero-actions`,children:[(0,c.jsxs)(`a`,{className:`button button-ghost button-sm`,href:`https://github.com/${e.login}`,target:`_blank`,rel:`noreferrer`,children:[(0,c.jsx)(f,{}),` Ver perfil`]}),(0,c.jsx)(`button`,{type:`button`,className:`button button-ghost button-sm curso-sair`,onClick:()=>{localStorage.removeItem(u),t(null)},children:`Remover identificação`})]})]}):(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(`p`,{className:`curso-ajuda`,children:`Informe seu usuário do GitHub para identificar este painel com seu nome e foto. É opcional e não é um login: o progresso fica salvo só neste navegador.`}),(0,c.jsxs)(`button`,{type:`button`,className:`button button-primary curso-entrar`,onClick:()=>{o(``),m.current?.showModal()},children:[(0,c.jsx)(f,{}),` Informar usuário do GitHub`]})]}),(0,c.jsx)(`dialog`,{ref:m,className:`curso-dialogo`,"aria-labelledby":`gh-titulo`,onClick:e=>e.target===m.current&&m.current.close(),children:(0,c.jsxs)(`form`,{onSubmit:async e=>{e.preventDefault();let r=n.trim().replace(/^@/,``);if(!r){o(`Digite seu usuário do GitHub.`);return}o(``),p(!0);try{let e=await fetch(`https://api.github.com/users/${encodeURIComponent(r)}`);if(e.status===404)throw Error(`Usuário não encontrado no GitHub.`);if(!e.ok)throw Error(`Erro ao consultar a API do GitHub. Tente novamente.`);let n=await e.json(),i={login:n.login,name:n.name||n.login,avatar:n.avatar_url,bio:n.bio||``,since:Date.now()};localStorage.setItem(u,JSON.stringify(i)),t(i),m.current?.close()}catch(e){o(e.message)}finally{p(!1)}},children:[(0,c.jsxs)(`h3`,{id:`gh-titulo`,children:[(0,c.jsx)(f,{}),` Usuário do GitHub`]}),(0,c.jsxs)(`p`,{children:[`Digite seu `,(0,c.jsx)(`strong`,{children:`usuário do GitHub`}),`. O site consulta a API pública do GitHub só para confirmar que o usuário existe e mostrar nome e foto.`]}),(0,c.jsx)(`label`,{htmlFor:`gh-input`,children:`Usuário do GitHub`}),(0,c.jsx)(`input`,{id:`gh-input`,type:`text`,placeholder:`seu-usuario`,value:n,onChange:e=>i(e.target.value),autoFocus:!0}),(0,c.jsx)(`p`,{className:`curso-erro`,role:`alert`,children:a}),(0,c.jsxs)(`div`,{className:`hero-actions`,children:[(0,c.jsx)(`button`,{type:`submit`,className:`button button-primary`,disabled:l,children:l?`Verificando...`:`Verificar e salvar`}),(0,c.jsx)(`button`,{type:`button`,className:`button button-ghost`,onClick:()=>m.current?.close(),children:`Cancelar`})]}),(0,c.jsx)(`p`,{className:`curso-ajuda`,children:`Nenhuma senha ou token é solicitado, e a identidade não é comprovada.`})]})})]})}function m({notas:e}){return(0,c.jsxs)(`div`,{className:`g2`,children:[(0,c.jsx)(r,{title:`Progresso por módulo`,children:l.map(([t,n])=>(0,c.jsxs)(`div`,{className:`curso-progresso`,children:[(0,c.jsxs)(`p`,{id:`p-${t}-rotulo`,children:[n,` `,(0,c.jsxs)(`span`,{children:[e[t],`%`]})]}),(0,c.jsx)(`div`,{className:`progress`,role:`progressbar`,"aria-labelledby":`p-${t}-rotulo`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":e[t],children:(0,c.jsx)(`span`,{style:{width:`${Math.min(e[t],100)}%`}})})]},t))}),(0,c.jsx)(p,{})]})}var h={m1:{titulo:`Avaliação do módulo - Fundamentos Linux`,texto:`10 questões objetivas. Aprovação: 70 % (7/10).`},m2:{titulo:`Avaliação do módulo - Administração Linux`,texto:`10 questões objetivas. Aprovação: 70 % (7/10).`},m3:{titulo:`Avaliação do módulo - Linux para Redes`,texto:`10 questões objetivas. Aprovação: 70 % (7/10).`},m4:{titulo:`Avaliação do módulo - Segurança Linux`,texto:`10 questões objetivas. Aprovação: 70 % (7/10).`}},g={m1:[[`Em uma distribuição GNU/Linux, qual alternativa descreve corretamente a relação entre kernel, shell e distribuição?`,[`Kernel é o interpretador de comandos; shell acessa o hardware diretamente.`,`Kernel gerencia recursos; shell interpreta comandos; distribuição integra kernel, ferramentas, pacotes e configuração.`,`Distribuição substitui o kernel quando há interface gráfica instalada.`,`Shell é responsável direto por memória, drivers e escalonamento de processos.`],1],[`Qual evidência é mais adequada para identificar a distribuição Linux instalada?`,[`chmod 755 /etc`,`cat /etc/os-release`,`kill -TERM 1`,`ls /tmp`],1],[`Por que /proc não deve ser tratado como um diretório comum em disco?`,[`Porque é uma visão virtual do kernel gerada dinamicamente, sem dados persistentes.`,`Porque armazena apenas documentos dos usuários.`,`Porque contém somente pacotes instalados pelo gerenciador.`,`Porque é exclusivo para arquivos de mídia e fontes.`],0],[`Qual sequência representa corretamente a execução de um comando no Linux?`,[`Usuário → Shell → Programa → Syscall → Kernel → Hardware`,`Hardware → navegador → editor de texto → usuário`,`Usuário → /var → /home → pacote → kernel`,`DNS → chmod → sudo → arquivo → disco`],0],[`O que é uma syscall (chamada de sistema) no contexto do Linux?`,[`Um comando de rede para testar latência entre hosts.`,`Uma solicitação controlada de um programa em user space para serviços do kernel.`,`Um script de shell que substitui comandos externos.`,`Um arquivo de configuração do systemd para serviços.`],1],[`Qual comando mostra as chamadas de sistema realizadas por um programa?`,[`chmod -R 755`,`strace -c ls`,`cat /etc/os-release`,`systemctl status`],1],[`Para um engenheiro de redes, qual diretório Linux contém as configurações de interface de rede?`,[`Somente em /home/usuario`,`Em /etc (ex: /etc/network/, /etc/netplan/) e em /sys/class/net/`,`/tmp/interfaces`,`/boot/grub/`],1],[`Qual afirmação sobre /sys/class/net está correta?`,[`É um diretório em disco com arquivos permanentes sobre interfaces de rede.`,`É um sistema de arquivos virtual que expõe atributos de interfaces de rede gerenciados pelo kernel.`,`Contém scripts de inicialização de rede do systemd.`,`Substitui /etc/network/interfaces em todas as distribuições.`],1],[`Qual shell é o padrão mais comum em servidores Linux e scripts de administração?`,[`fish`,`zsh`,`bash`,`dash`],2],[`O que acontece quando o shell recebe um comando do usuário?`,[`Ele acessa o hardware diretamente via driver embutido.`,`Ele faz fork do processo, usa exec para carregar o binário e o processo filho faz syscalls ao kernel.`,`Ele ignora o kernel e executa o comando diretamente na RAM.`,`Ele envia o comando por socket para o systemd processar.`],1]],m2:[[`UID e GID são importantes porque:`,[`Definem identidade de usuário e grupo usada pelo kernel no controle de acesso a arquivos e processos.`,`Indicam apenas a versão do kernel em uso.`,`Substituem endereços IP na identificação de hosts.`,`São parâmetros de otimização de CPU do scheduler.`],0],[`Em diretórios, a permissão x (execute) permite principalmente:`,[`Executar o diretório como binário ELF.`,`Traversar o diretório no caminho e acessar entradas conhecidas.`,`Criptografar automaticamente todos os arquivos dentro.`,`Impedir que root acesse os arquivos do diretório.`],1],[`Qual interpretação de chmod 750 está correta?`,[`Dono rwx (7), grupo r-x (5), outros sem acesso (0).`,`Dono r-- (4), grupo rw- (6), outros rwx (7).`,`Todos os usuários têm rwx completo.`,`Dono sem acesso, grupo total, outros somente leitura.`],0],[`Por que /etc/shadow deve ser legível apenas por root?`,[`Porque contém hashes de senhas que podem ser atacados offline se expostos.`,`Porque é grande demais para usuários normais abrirem.`,`Porque contém configurações de firewall sensíveis.`,`Porque o systemd precisa de acesso exclusivo a ele.`],0],[`O que ocorre com novos arquivos criados em diretório com bit SGID ativado?`,[`Herdam o grupo do diretório, facilitando colaboração entre membros do mesmo grupo.`,`Ficam com permissão 777 automaticamente.`,`São criados somente como root.`,`Ficam imutáveis e não podem ser removidos.`],0],[`Para verificar estado e logs de um serviço systemd, a combinação mais adequada é:`,[`systemctl status + journalctl -u`,`touch e mkdir apenas`,`cat /proc/cpuinfo e chmod`,`tar e gzip`],0],[`O que significa um processo no estado Z (zombie)?`,[`Processo rodando com prioridade máxima consumindo toda a CPU.`,`Processo finalizado cujo pai ainda não coletou o código de saída com wait().`,`Processo dormindo aguardando I/O de rede.`,`Processo parado por SIGSTOP aguardando SIGCONT.`],1],[`Qual a diferença entre SIGTERM e SIGKILL?`,[`SIGTERM pode ser capturado pelo processo, permitindo limpeza; SIGKILL não pode ser ignorado e termina imediatamente.`,`SIGTERM é mais forte que SIGKILL e sempre funciona primeiro.`,`SIGKILL reinicia o processo; SIGTERM apenas o pausa.`,`São equivalentes, apenas têm números diferentes.`],0],[`Por que atualização de pacotes em servidor deve ser planejada?`,[`Pode alterar dependências, comportamento de serviços e exigir reinicialização, impactando disponibilidade.`,`Nunca altera o comportamento do sistema operacional.`,`Remove todos os logs automaticamente ao concluir.`,`Impede qualquer vulnerabilidade por si só sem necessidade de testes.`],0],[`O que faz o logrotate no Linux?`,[`Rotaciona, comprime e expira arquivos de log para evitar que /var/log encha o disco.`,`Criptografa logs de autenticação para conformidade com LGPD.`,`Copia logs em tempo real para servidor remoto via syslog.`,`Converte logs do systemd em formato XML para análise.`],0]],m3:[[`Qual comando mostra endereços IP configurados nas interfaces de rede?`,[`ip addr show`,`passwd -l`,`chmod -R 777`,`journalctl -p err`],0],[`Se ping para 8.8.8.8 funciona, mas ping para www.unb.br falha com 'Name or service not known', o diagnóstico inicial deve focar em:`,[`Problema de DNS/resolução de nomes - conectividade IP está funcionando.`,`Permissão SUID em /bin/ping.`,`Compactação tar corrompida.`,`Diretório /home cheio.`],0],[`O comando ss -tulpen é útil para:`,[`Listar sockets TCP/UDP em escuta com o processo associado e porta.`,`Criar novos usuários no sistema.`,`Alterar senha de contas de serviço.`,`Montar dispositivos de armazenamento externo.`],0],[`Qual informação ip route get 8.8.8.8 fornece?`,[`Qual rota (interface, gateway) o sistema usaria para chegar a 8.8.8.8.`,`Quais usuários estão conectados ao sistema.`,`Quais arquivos têm permissão 777 no sistema.`,`Qual editor de texto está configurado como padrão.`],0],[`Um troubleshooting de rede criterioso deve validar em ordem:`,[`Interface → IP → Rota → DNS → Porta → Aplicação`,`Apenas reinstalação do kernel se houver problema.`,`Somente aparência e tema do terminal.`,`Apenas executar rm -rf e reconfigurar.`],0],[`O arquivo /etc/resolv.conf configura:`,[`Os servidores DNS que o sistema usa para resolver nomes.`,`As permissões de arquivos temporários em /tmp.`,`As interfaces de rede com endereços estáticos.`,`Os usuários com permissão de acesso remoto SSH.`],0],[`Qual afirmação sobre o socket de rede está correta?`,[`Um socket é identificado pela combinação protocolo + IP local + porta local + IP remoto + porta remota.`,`Socket é sinônimo de arquivo de configuração de interface.`,`Porta e socket são termos intercambiáveis sem diferença técnica.`,`Sockets existem apenas para protocolo UDP.`],0],[`Por que traceroute pode mostrar asteriscos (*) em alguns saltos?`,[`Porque roteadores podem descartar ou não responder a pacotes TTL-exceeded por política de filtragem.`,`Porque o comando requer privilégios de root para mostrar todos os saltos.`,`Porque a rota não tem gateway padrão configurado.`,`Porque o DNS falhou na resolução dos nomes dos roteadores.`],0],[`Qual comando lista processos que estão ouvindo em portas de rede com seus PIDs?`,[`ss -tulpen ou lsof -i -P -n`,`cat /etc/hosts`,`df -hT`,`find / -perm -4000`],0],[`O que diferencia a interface lo (loopback) das interfaces físicas?`,[`lo é uma interface virtual que aponta para o próprio host (127.0.0.1); nunca trafega dados em rede física.`,`lo é uma interface de backup ativada quando a física falha.`,`lo tem endereço MAC como qualquer interface Ethernet.`,`lo é criada pelo NetworkManager para redes sem fio.`],0]],m4:[[`Hardening de servidor Linux significa:`,[`Reduzir superfície de ataque com configuração segura, menor privilégio e remoção do desnecessário.`,`Instalar todos os serviços disponíveis para ter redundância.`,`Apagar logs para liberar espaço em /var.`,`Abrir todas as portas para facilitar testes de conectividade.`],0],[`Qual fonte é mais adequada para investigar eventos de autenticação em sistemas com systemd?`,[`journalctl (filtrando por _COMM=sshd ou -u ssh)`,`mkdir /var/log/novo`,`echo 'ok' > /etc/passwd`,`tree /usr/share`],0],[`No firewall de host com iptables/nftables, a chain INPUT trata:`,[`Tráfego destinado ao próprio host (pacotes que chegam e são processados localmente).`,`Arquivos criados no diretório /tmp.`,`Usuários membros do grupo sudo.`,`Tamanho máximo de memória RAM utilizada.`],0],[`Uma configuração segura de SSH deve incluir:`,[`Chaves públicas, PermitRootLogin no, PasswordAuthentication no e logs auditados.`,`Root com senha simples para facilitar acesso de emergência.`,`Desativar todo registro de eventos para melhorar performance.`,`Chave privada compartilhada no repositório Git do projeto.`],0],[`Por que logs de autenticação devem ser preservados e protegidos?`,[`Permitem correlacionar usuário, horário, origem IP, ação e resultado para investigação de incidentes.`,`Substituem completamente o uso de firewall.`,`Criam contas de usuário automaticamente ao crescer.`,`Impedem qualquer ataque por si só sem outras medidas.`],0],[`Por que binários SUID devem ser revisados periodicamente?`,[`Um binário SUID vulnerável pode ser explorado para obter privilégios de root a partir de conta limitada.`,`Binários SUID consomem mais CPU do que binários normais.`,`SUID impede que o systemd inicie serviços corretamente.`,`Apenas root pode executar binários SUID.`],0],[`O que faz o fail2ban em um servidor Linux?`,[`Monitora logs, detecta tentativas repetidas de autenticação e bloqueia IPs ofensores via firewall.`,`Cria usuários temporários para testes de penetração.`,`Comprime automaticamente logs maiores que 1 GB.`,`Substitui o daemon SSH por uma versão mais segura.`],0],[`Por que PermitRootLogin deve ser 'no' em /etc/ssh/sshd_config?`,[`Porque força o uso de contas com nome de usuário + sudo, dificultando ataques de força bruta direcionados ao root.`,`Porque root não existe em sistemas Linux modernos.`,`Porque o root não tem chave pública por padrão.`,`Porque o SSH não suporta autenticação de root tecnicamente.`],0],[`Qual a diferença entre iptables e ufw?`,[`iptables configura as regras do Netfilter, no kernel; ufw é uma interface simplificada sobre iptables/nftables.`,`São equivalentes - apenas têm sintaxes diferentes para o mesmo binário.`,`ufw é mais seguro por usar criptografia; iptables não.`,`iptables foi removido do Linux e substituído por ufw.`],0],[`Qual vantagem de usar chave pública SSH em vez de senha?`,[`Elimina a possibilidade de ataque de força bruta online sobre credenciais, pois a autenticação é criptográfica.`,`Chave pública torna o SSH mais lento, mas mais legível.`,`Senha é mais segura porque pode ser trocada a qualquer momento.`,`Chave pública só funciona na mesma sub-rede do servidor.`],0]]},_=[2,0,3,1,3,2,0,1,2,3],v={m1:0,m2:3,m3:5,m4:7};function y(e,t,n,r){let i=_[(t+v[e])%_.length]%n,a=Array.from({length:n},(e,t)=>t).filter(e=>e!==r);return a.splice(i,0,r),a}function b({modulo:e,onNota:t}){let n=g[e],r=h[e],[i,a]=(0,s.useState)({}),[o,l]=(0,s.useState)(null),[u,d]=(0,s.useState)([]),f=(e,t)=>{a(n=>({...n,[e]:t})),d([]),l(null)};return(0,c.jsxs)(`div`,{className:`curso-avaliacao`,id:`quiz-${e}`,children:[(0,c.jsx)(`h3`,{children:r.titulo}),(0,c.jsx)(`p`,{children:r.texto}),n.map(([t,n,r],a)=>(0,c.jsxs)(`fieldset`,{className:`curso-questao`,children:[(0,c.jsxs)(`legend`,{children:[a+1,`. `,t]}),y(e,a,n.length,r).map(t=>(0,c.jsxs)(`label`,{children:[(0,c.jsx)(`input`,{type:`radio`,name:`${e}-${a}`,value:t,checked:i[a]===t,onChange:()=>f(a,t)}),` `,n[t]]},t)),o&&(0,c.jsx)(`p`,{className:`curso-retorno ${i[a]===r?`is-ok`:`is-erro`}`,children:i[a]===r?`Resposta certa.`:`Resposta errada: revise este ponto e tente de novo.`})]},a)),(0,c.jsx)(`button`,{type:`button`,className:`button button-primary`,onClick:()=>{let r=n.map((e,t)=>t).filter(e=>i[e]===void 0);if(d(r),r.length){l(null);return}let a=n.filter((e,t)=>i[t]===e[2]).length,o=Math.round(a/n.length*100);try{localStorage.setItem(`linux-course-${e}`,String(o))}catch{}l({ok:a,pct:o}),t(e,o)},children:`Corrigir avaliação`}),(0,c.jsxs)(`p`,{className:`curso-resultado${o?o.pct>=70?` is-ok`:` is-erro`:u.length?` is-erro`:``}`,"aria-live":`polite`,children:[u.length>0&&`Responda todas as questões antes de corrigir. Sem resposta: ${u.map(e=>e+1).join(`, `)}.`,o&&`Resultado: ${o.ok}/${n.length} (${o.pct}%). ${o.pct>=70?`Aprovado.`:`Revisar o módulo antes de avançar.`}`]})]})}var x=`<!-- Conteúdo de guias/index-linux.html (módulos e referências). As avaliações são renderizadas pelo React. -->
<section id="mapa">
<div class="module-title"><span class="num">Mapa</span><h2>Organização acadêmica do curso</h2></div>
<div class="timeline">
  <div><strong><span class="num-item">1</span>Teoria</strong><span>conceito, contexto e risco</span></div>
  <div><strong><span class="num-item">2</span>Diagrama</strong><span>visualização da arquitetura</span></div>
  <div><strong><span class="num-item">3</span>Comando</strong><span>finalidade e sintaxe</span></div>
  <div><strong><span class="num-item">4</span>Saída</strong><span>o que observar</span></div>
  <div><strong><span class="num-item">5</span>Prática</strong><span>execução em laboratório</span></div>
  <div><strong><span class="num-item">6</span>Avaliação</strong><span>questões objetivas</span></div>
</div>
</section>

<section class="module module-block" id="m1">
<div class="module-title"><span class="num">Módulo 1</span><h2>Fundamentos Linux</h2></div>
<p class="lead">Do Unix ao shell: visão histórica e conceitual, terminal, árvore de diretórios, documentação e comandos essenciais - tudo conectado à prática de redes.</p>
<div class="module-map">
  <a class="mini-card" href="#m1-a1"><strong>Aula 1.1 - Unix, GNU/Linux e distribuições</strong><span>Origem, filosofia e por que o Linux domina infraestruturas de rede.</span></a>
  <a class="mini-card" href="#m1-a2"><strong>Aula 1.2 - Kernel, shell e syscalls</strong><span>Arquitetura de camadas: usuário, espaço de kernel e hardware.</span></a>
  <a class="mini-card" href="#m1-a3"><strong>Aula 1.3 - Hierarquia de diretórios (FHS)</strong><span>Localizar configurações, logs, binários e sistemas de arquivo virtuais.</span></a>
  <a class="mini-card" href="#m1-a4"><strong>Aula 1.4 - Navegação, arquivos e pipes</strong><span>Terminal autônomo: pipes, redirecionamento e documentação interna.</span></a>
</div>

<!-- M1-A1 -->
<article class="lesson" id="m1-a1">
<div class="lesson-head"><span class="lesson-code">M1-A1</span><h3>Aula 1.1 - Unix, GNU/Linux e distribuições</h3></div>
<p class="objective"><strong>Objetivo:</strong> Compreender a origem do Linux, o papel das distribuições e por que servidores, redes e segurança usam amplamente ambientes Unix-like.</p>

<div class="theory">
<h4>Teoria essencial</h4>
<ul>
  <li><strong>Unix (1969, Bell Labs):</strong> sistema multitarefa e multiusuário que introduziu a filosofia de <em>ferramentas pequenas, combinadas por texto</em>. Cada programa faz uma coisa bem; a composição cria poder.</li>
  <li><strong>GNU (1983, Richard Stallman):</strong> projeto para criar um sistema operacional livre compatível com Unix. Produziu compiladores (GCC), editores (Emacs), shell (bash) e centenas de utilitários - mas não o kernel.</li>
  <li><strong>Linux (1991, Linus Torvalds):</strong> o kernel que completou o sistema GNU. A combinação GNU/Linux forma o que popularmente chamamos de "Linux".</li>
  <li><strong>Distribuição:</strong> integração de kernel + shell + bibliotecas + gerenciador de pacotes + documentação + comunidade. Exemplos: Debian, Ubuntu, RHEL, Fedora, Arch.</li>
  <li><strong>Relevância para redes:</strong> mais de 70 % dos servidores, 90 % da infraestrutura em nuvem, roteadores comerciais (Cisco IOS-XE, Junos) e switches correm Linux ou derivados Unix.</li>
</ul>
</div>

<div class="callout callout-info">
<strong>Conceito-chave: filosofia Unix</strong>
"Escreva programas que façam uma coisa e façam bem. Escreva programas que trabalhem juntos. Escreva programas que tratem texto como interface universal." - Doug McIlroy, 1978.
Essa filosofia é o motivo pelo qual <code>grep | awk | sort | uniq</code> é mais poderoso que qualquer ferramenta monolítica.
</div>

<h4>Famílias de distribuições Linux</h4>
<table class="table">
<thead><tr><th>Família</th><th>Distribuições</th><th>Gerenciador</th><th>Uso típico em redes</th></tr></thead>
<tbody>
<tr><td><strong>Debian</strong></td><td>Debian, Ubuntu, Kali Linux, Raspberry Pi OS</td><td>apt / dpkg</td><td>Laboratórios, servidores web, pentest (Kali)</td></tr>
<tr><td><strong>Red Hat</strong></td><td>RHEL, Rocky Linux, AlmaLinux, Fedora, CentOS</td><td>dnf / rpm</td><td>Servidores corporativos, ambientes certificados</td></tr>
<tr><td><strong>SUSE</strong></td><td>openSUSE Leap, SLES</td><td>zypper / rpm</td><td>Telecomunicações, mainframe</td></tr>
<tr><td><strong>Arch</strong></td><td>Arch Linux, Manjaro</td><td>pacman</td><td>Uso avançado, customização total</td></tr>
</tbody>
</table>

<div class="callout callout-tip">
<strong>Dica para engenheiros de redes</strong>
Em laboratórios acadêmicos, prefira <strong>Ubuntu Server LTS</strong> (suporte de 5 anos). Em ambientes corporativos, RHEL/Rocky Linux são os mais exigidos no mercado. Em testes de segurança, Kali Linux já traz ferramentas instaladas.
</div>

<h4>Comandos explicados</h4>
<pre class="cmd"><code><span class="tok-prompt">$</span> <span class="tok-cmd">uname</span> <span class="tok-opt">-a</span>          <span class="tok-comment"># Kernel, hostname, arquitetura e data de compilação</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">cat</span> <span class="tok-path">/etc/os-release</span> <span class="tok-comment"># Nome e versão da distribuição</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">hostnamectl</span>       <span class="tok-comment"># Hostname, distro, kernel e tipo de virtualização</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">lsb_release</span> <span class="tok-opt">-a</span>   <span class="tok-comment"># Resumo da distro (requer lsb-release instalado)</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">whoami</span>            <span class="tok-comment"># Usuário efetivo da sessão</span></code></pre>
<pre class="output"><code>Linux srv-redes 6.1.0-21-amd64 #1 SMP PREEMPT_DYNAMIC Debian 6.1.90-1 x86_64 GNU/Linux
PRETTY_NAME="Debian GNU/Linux 12 (bookworm)"
NAME="Debian GNU/Linux"
VERSION_ID="12"
ID=debian
   Static hostname: srv-redes
         Icon name: computer-vm
           Chassis: vm
        Machine ID: a3f2...
           Boot ID: c91e...
  Operating System: Debian GNU/Linux 12 (bookworm)
            Kernel: Linux 6.1.0-21-amd64
      Architecture: x86-64
   Virtualization: kvm</code></pre>

<div class="activity">
<h4>Atividade prática exigida</h4>
<ol>
  <li>Identifique distribuição, versão, kernel e arquitetura.</li>
  <li>Descubra a família da distribuição e qual gerenciador de pacotes ela usa.</li>
  <li>Explique a diferença entre "Linux como kernel" e "Linux como distribuição".</li>
  <li>Pesquise qual distro é mais utilizada em servidores de ISP na sua região.</li>
</ol>
<p><strong>Entrega:</strong> relatório Markdown - comando, saída, interpretação e conclusão.</p>
</div>
</article>

<!-- M1-A2 -->
<article class="lesson" id="m1-a2">
<div class="lesson-head"><span class="lesson-code">M1-A2</span><h3>Aula 1.2 - Kernel, shell e chamadas de sistema</h3></div>
<p class="objective"><strong>Objetivo:</strong> Entender que comandos não falam diretamente com o hardware: o shell interpreta, programas executam syscalls e o kernel gerencia todos os recursos.</p>

<div class="theory">
<h4>Teoria essencial</h4>
<ul>
  <li><strong>Kernel:</strong> núcleo do SO. Controla processos, memória, sistema de arquivos, dispositivos e rede. Roda em <em>modo privilegiado</em> (Ring 0 na arquitetura x86), com acesso irrestrito ao hardware.</li>
  <li><strong>User Space:</strong> onde rodam aplicações, shell e bibliotecas. Operam em Ring 3 - sem acesso direto ao hardware. Para acessar recursos do kernel, precisam fazer syscalls.</li>
  <li><strong>Syscall (chamada de sistema):</strong> mecanismo de solicitação controlada ao kernel. Ex: <code>open()</code> para abrir arquivo, <code>socket()</code> para criar socket de rede, <code>send()</code>/<code>recv()</code> para transmitir dados.</li>
  <li><strong>Shell:</strong> interpretador de comandos que recebe texto do usuário, faz expansões (variáveis, globs, subshells), e cria processos (fork + exec) para cada comando.</li>
  <li><strong>Importância para segurança:</strong> a separação kernel/user impede que processos comuns acessem memória de outros processos ou hardware diretamente - base do isolamento de segurança.</li>
</ul>
</div>

<h4>Diagrama: Arquitetura de camadas do Linux</h4>
<div class="svg-wrap">
<svg role="img" aria-label="Fig. 1: Arquitetura de camadas do Linux" viewBox="0 0 680 340" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:680px;display:block;margin:0 auto;">
  <defs>
    <marker id="arw" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
      <polygon points="0 0,7 2.5,0 5" fill="#006633"/>
    </marker>
  </defs>
  <rect width="680" height="340" fill="#ffffff" rx="10"/>
  <!-- Hardware -->
  <rect x="10" y="285" width="660" height="46" fill="rgba(91, 103, 118, 0.14)" rx="7" stroke="rgba(217, 222, 229, 0.60)" stroke-width="1"/>
  <text x="340" y="302" text-anchor="middle" font-family="Courier New" font-size="9" font-weight="900" fill="#5b6776" letter-spacing="2">HARDWARE</text>
  <text x="90"  y="321" text-anchor="middle" font-family="Courier New" font-size="9" fill="#0b6e80">CPU</text>
  <text x="210" y="321" text-anchor="middle" font-family="Courier New" font-size="9" fill="#0b6e80">RAM</text>
  <text x="340" y="321" text-anchor="middle" font-family="Courier New" font-size="9" fill="#0b6e80">DISCO</text>
  <text x="470" y="321" text-anchor="middle" font-family="Courier New" font-size="9" fill="#0b6e80">PLACA DE REDE</text>
  <text x="600" y="321" text-anchor="middle" font-family="Courier New" font-size="9" fill="#0b6e80">USB/PCI</text>
  <!-- Kernel Space -->
  <rect x="10" y="120" width="660" height="155" fill="rgba(179, 38, 30, 0.05)" rx="7" stroke="rgba(179, 38, 30, 0.22)" stroke-width="1"/>
  <text x="340" y="138" text-anchor="middle" font-family="Courier New" font-size="9" font-weight="900" fill="#b3261e" letter-spacing="2">KERNEL SPACE - Ring 0</text>
  <!-- Scheduler -->
  <rect x="22"  y="148" width="130" height="42" fill="rgba(179, 38, 30, 0.13)" rx="5" stroke="rgba(179, 38, 30, 0.22)" stroke-width="1"/>
  <text x="87"  y="165" text-anchor="middle" font-family="Courier New" font-size="8" font-weight="700" fill="#b3261e">Scheduler</text>
  <text x="87"  y="178" text-anchor="middle" font-family="Courier New" font-size="7" fill="#b3261e">Processos/CPU</text>
  <!-- Memory -->
  <rect x="160" y="148" width="130" height="42" fill="rgba(179, 38, 30, 0.13)" rx="5" stroke="rgba(179, 38, 30, 0.22)" stroke-width="1"/>
  <text x="225" y="165" text-anchor="middle" font-family="Courier New" font-size="8" font-weight="700" fill="#b3261e">Memória</text>
  <text x="225" y="178" text-anchor="middle" font-family="Courier New" font-size="7" fill="#b3261e">Paginação/Swap</text>
  <!-- Network Stack -->
  <rect x="298" y="148" width="130" height="42" fill="rgba(179, 38, 30, 0.13)" rx="5" stroke="rgba(179, 38, 30, 0.22)" stroke-width="1"/>
  <text x="363" y="165" text-anchor="middle" font-family="Courier New" font-size="8" font-weight="700" fill="#b3261e">Stack TCP/IP</text>
  <text x="363" y="178" text-anchor="middle" font-family="Courier New" font-size="7" fill="#b3261e">Sockets/Filtros</text>
  <!-- VFS -->
  <rect x="436" y="148" width="100" height="42" fill="rgba(179, 38, 30, 0.13)" rx="5" stroke="rgba(179, 38, 30, 0.22)" stroke-width="1"/>
  <text x="486" y="165" text-anchor="middle" font-family="Courier New" font-size="8" font-weight="700" fill="#b3261e">VFS</text>
  <text x="486" y="178" text-anchor="middle" font-family="Courier New" font-size="7" fill="#b3261e">ext4/xfs/tmpfs</text>
  <!-- LSM -->
  <rect x="544" y="148" width="116" height="42" fill="rgba(106, 61, 168, 0.10)" rx="5" stroke="rgba(106, 61, 168, 0.22)" stroke-width="1"/>
  <text x="602" y="165" text-anchor="middle" font-family="Courier New" font-size="8" font-weight="700" fill="#6a3da8">LSM</text>
  <text x="602" y="178" text-anchor="middle" font-family="Courier New" font-size="7" fill="#6a3da8">SELinux/AppArmor</text>
  <!-- Device Drivers -->
  <rect x="22" y="200" width="638" height="36" fill="rgba(168, 80, 10, 0.07)" rx="5" stroke="rgba(168, 80, 10, 0.22)" stroke-width="1"/>
  <text x="341" y="215" text-anchor="middle" font-family="Courier New" font-size="8" font-weight="700" fill="#a8500a">Drivers de Dispositivo</text>
  <text x="341" y="228" text-anchor="middle" font-family="Courier New" font-size="7" fill="#a8500a">placa de rede · controladora de disco · USB · áudio · framebuffer · serial…</text>
  <!-- Syscall line -->
  <line x1="10" y1="118" x2="670" y2="118" stroke="#003366" stroke-width="2" stroke-dasharray="5,3"/>
  <rect x="218" y="108" width="244" height="14" fill="#ffffff" rx="3"/>
  <text x="340" y="119" text-anchor="middle" font-family="Courier New" font-size="8" font-weight="900" fill="#006633" letter-spacing="1">── INTERFACE DE SYSCALLS ──</text>
  <!-- User Space -->
  <rect x="10" y="15" width="660" height="96" fill="rgba(11, 110, 128, 0.05)" rx="7" stroke="rgba(11, 110, 128, 0.22)" stroke-width="1"/>
  <text x="340" y="32" text-anchor="middle" font-family="Courier New" font-size="9" font-weight="900" fill="#0b6e80" letter-spacing="2">USER SPACE - Ring 3</text>
  <!-- Applications -->
  <rect x="22" y="40" width="175" height="42" fill="rgba(11, 110, 128, 0.10)" rx="5" stroke="rgba(11, 110, 128, 0.22)" stroke-width="1"/>
  <text x="109" y="57" text-anchor="middle" font-family="Courier New" font-size="8" font-weight="700" fill="#0b6e80">Aplicações</text>
  <text x="109" y="70" text-anchor="middle" font-family="Courier New" font-size="7" fill="#0b6e80">curl ssh vim ping ps nmap…</text>
  <!-- Shell -->
  <rect x="207" y="40" width="175" height="42" fill="rgba(0, 102, 51, 0.08)" rx="5" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>
  <text x="294" y="57" text-anchor="middle" font-family="Courier New" font-size="8" font-weight="700" fill="#006633">Shell</text>
  <text x="294" y="70" text-anchor="middle" font-family="Courier New" font-size="7" fill="#006633">bash · zsh · fish · dash</text>
  <!-- Libraries -->
  <rect x="392" y="40" width="268" height="42" fill="rgba(168, 80, 10, 0.07)" rx="5" stroke="rgba(168, 80, 10, 0.22)" stroke-width="1"/>
  <text x="526" y="57" text-anchor="middle" font-family="Courier New" font-size="8" font-weight="700" fill="#a8500a">Bibliotecas de Sistema</text>
  <text x="526" y="70" text-anchor="middle" font-family="Courier New" font-size="7" fill="#a8500a">glibc · musl · libpthread · OpenSSL…</text>
  <!-- Arrows -->
  <line x1="340" y1="91"  x2="340" y2="108" stroke="#003366" stroke-width="1.5" marker-end="url(#arw)"/>
  <line x1="340" y1="248" x2="340" y2="280" stroke="#003366" stroke-width="1.5" marker-end="url(#arw)"/>
</svg>
<figcaption>Fig. 1 - Arquitetura de camadas do Linux. O kernel media todo acesso ao hardware; aplicações nunca acessam hardware diretamente.</figcaption>
</div>

<h4>Chamadas de sistema relevantes para redes</h4>
<table class="table">
<thead><tr><th>Syscall</th><th>O que faz</th><th>Exemplo de uso</th></tr></thead>
<tbody>
<tr><td><code>socket()</code></td><td>Cria um socket de rede</td><td>Qualquer aplicação cliente/servidor</td></tr>
<tr><td><code>bind()</code></td><td>Associa socket a endereço/porta</td><td>Servidor HTTP ouvindo na porta 80</td></tr>
<tr><td><code>connect()</code></td><td>Inicia conexão TCP</td><td>curl abrindo conexão HTTPS</td></tr>
<tr><td><code>send()/recv()</code></td><td>Envia/recebe dados</td><td>Transferência de dados em qualquer protocolo</td></tr>
<tr><td><code>open()</code></td><td>Abre arquivo (retorna file descriptor)</td><td>cat, ls lendo /proc/net/tcp</td></tr>
<tr><td><code>fork()/exec()</code></td><td>Cria processo filho / substitui imagem</td><td>Shell criando cada comando</td></tr>
</tbody>
</table>

<div class="callout callout-warn">
<strong>Atenção - segurança</strong>
A separação entre kernel space e user space é a principal barreira de segurança do SO. Vulnerabilidades de <em>privilege escalation</em> geralmente exploram falhas que permitem que código de user space execute com privilégios de Ring 0. Por isso, manter o kernel atualizado é obrigação, não opção.
</div>

<h4>Comandos explicados</h4>
<pre class="cmd"><code><span class="tok-prompt">$</span> <span class="tok-cmd">echo</span> <span class="tok-var">$SHELL</span>                          <span class="tok-comment"># Shell padrão configurado na conta</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">ps</span> <span class="tok-opt">-p</span> <span class="tok-var">$$</span>                           <span class="tok-comment"># Processo do shell atual (PID e nome)</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">strace</span> <span class="tok-opt">-c</span> <span class="tok-cmd">ls</span> <span class="tok-op">&gt;</span><span class="tok-path">/dev/null</span>            <span class="tok-comment"># Resume syscalls feitas por ls</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">strace</span> <span class="tok-opt">-e</span> trace=network <span class="tok-cmd">curl</span> -s http://1.1.1.1 <span class="tok-op">&gt;</span><span class="tok-path">/dev/null</span> <span class="tok-comment"># Syscalls de rede do curl</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">dmesg</span> <span class="tok-op">|</span> <span class="tok-cmd">tail</span> <span class="tok-opt">-20</span>                  <span class="tok-comment"># Mensagens recentes do kernel</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">cat</span> <span class="tok-path">/proc/version</span>                  <span class="tok-comment"># Versão do kernel e compilador usado</span></code></pre>
<pre class="output"><code>/bin/bash
  PID TTY          TIME CMD
 1234 pts/0    00:00:00 bash

% time     seconds  usecs/call     calls    errors syscall
------ ----------- ----------- --------- --------- ----------------
 28.45    0.000112          11        10           read
 24.88    0.000098           8        12         2 openat
 18.52    0.000073           6        12           mmap
 ...
socket(AF_INET, SOCK_STREAM, IPPROTO_TCP) = 3
connect(3, {sa_family=AF_INET, sin_port=htons(80), sin_addr=...}, 16)</code></pre>

<div class="activity">
<h4>Atividade prática exigida</h4>
<ol>
  <li>Desenhe o fluxo completo: Usuário → Shell → Programa → Syscall → Kernel → Hardware.</li>
  <li>Use <code>strace -e trace=network</code> em um comando de rede e identifique a syscall <code>connect()</code>.</li>
  <li>Compare a saída de <code>echo $SHELL</code> e <code>ps -p $$</code> - eles sempre batem? Por quê?</li>
  <li>Explique por que <code>dmesg</code> pode exigir privilégios em sistemas modernos.</li>
</ol>
<p><strong>Entrega:</strong> relatório Markdown - comando, saída, interpretação e conclusão.</p>
</div>
</article>

<!-- M1-A3 -->
<article class="lesson" id="m1-a3">
<div class="lesson-head"><span class="lesson-code">M1-A3</span><h3>Aula 1.3 - Hierarquia de diretórios Linux (FHS)</h3></div>
<p class="objective"><strong>Objetivo:</strong> Localizar configurações, logs, usuários, binários, dispositivos e arquivos virtuais do kernel com segurança e precisão.</p>

<div class="theory">
<h4>Teoria essencial</h4>
<ul>
  <li><strong>FHS - Filesystem Hierarchy Standard:</strong> padrão que define onde cada tipo de arquivo deve residir. Garante previsibilidade entre distros.</li>
  <li><strong>Raiz única (<code>/</code>):</strong> Linux usa uma árvore única. Discos, partições e dispositivos de rede são <em>montados</em> como subdiretórios - não existem letras de unidade como no Windows.</li>
  <li><strong>Inode:</strong> estrutura interna que armazena metadados (permissões, dono, timestamps, tamanho, ponteiros para blocos). O <em>nome</em> do arquivo é apenas uma entrada de diretório que aponta para o inode.</li>
  <li><strong>Sistemas de arquivos virtuais:</strong> <code>/proc</code> e <code>/sys</code> não existem em disco - são gerados pelo kernel em tempo real, expondo estado interno. <code>/dev</code> é gerenciado pelo <code>udev</code>.</li>
  <li><strong>Implicação para redes:</strong> configurações de interfaces de rede ficam em <code>/etc/network/</code> ou <code>/etc/netplan/</code>; logs em <code>/var/log/</code>; dispositivos de rede em <code>/sys/class/net/</code>.</li>
</ul>
</div>

<h4>Mapa visual da hierarquia</h4>
<div class="svg-wrap">
<svg role="img" aria-label="Fig. 2: Hierarquia FHS com subdiretórios de /etc e /var mais relevantes para administração de redes" viewBox="0 0 960 430" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:960px;display:block;margin:0 auto;">
  <rect width="960" height="430" fill="#ffffff" rx="10"/>

  <!-- ROOT -->
  <rect x="420" y="10" width="120" height="34" fill="rgba(0, 102, 51, 0.15)" rx="6" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1.5"/>
  <text x="480" y="33" text-anchor="middle" font-family="Courier New" font-size="13" font-weight="900" fill="#006633">/</text>

  <!-- Root drop + horizontal trunk -->
  <line x1="480" y1="44" x2="480" y2="58" stroke="#003366" stroke-width="1" stroke-dasharray="3,2"/>
  <line x1="48"  y1="58" x2="912" y2="58" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>

  <!-- Vertical drops to L1 boxes (centers: 48,144,240,336,432,528,624,720,816,912) -->
  <line x1="48"  y1="58" x2="48"  y2="68" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>
  <line x1="144" y1="58" x2="144" y2="68" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>
  <line x1="240" y1="58" x2="240" y2="68" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>
  <line x1="336" y1="58" x2="336" y2="68" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>
  <line x1="432" y1="58" x2="432" y2="68" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>
  <line x1="528" y1="58" x2="528" y2="68" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>
  <line x1="624" y1="58" x2="624" y2="68" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>
  <line x1="720" y1="58" x2="720" y2="68" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>
  <line x1="816" y1="58" x2="816" y2="68" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>
  <line x1="912" y1="58" x2="912" y2="68" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>

  <!-- ── L1 BOXES (x=center-44, width=88, height=66) ── -->
  <!-- /bin  center=48  x=4 -->
  <rect x="4"   y="68" width="88" height="66" fill="rgba(11, 110, 128, 0.08)" rx="5" stroke="rgba(11, 110, 128, 0.22)"  stroke-width="1"/>
  <text x="48"  y="88"  text-anchor="middle" font-family="Courier New" font-size="11" font-weight="900" fill="#0b6e80">/bin</text>
  <text x="48"  y="104" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5b6776">Binários</text>
  <text x="48"  y="128" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5b6776">essenciais</text>

  <!-- /boot center=144 x=100 -->
  <rect x="100" y="68" width="88" height="66" fill="rgba(11, 110, 128, 0.08)" rx="5" stroke="rgba(11, 110, 128, 0.22)"  stroke-width="1"/>
  <text x="144" y="88"  text-anchor="middle" font-family="Courier New" font-size="11" font-weight="900" fill="#0b6e80">/boot</text>
  <text x="144" y="104" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5b6776">Kernel e</text>
  <text x="144" y="120" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5b6776">bootloader</text>

  <!-- /dev  center=240 x=196 -->
  <rect x="196" y="68" width="88" height="66" fill="rgba(168, 80, 10, 0.07)" rx="5" stroke="rgba(168, 80, 10, 0.22)" stroke-width="1"/>
  <text x="240" y="88"  text-anchor="middle" font-family="Courier New" font-size="11" font-weight="900" fill="#a8500a">/dev</text>
  <text x="240" y="104" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5b6776">Dispositivos</text>
  <text x="240" y="120" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5b6776">(virtual)</text>

  <!-- /etc  center=336 x=292 ★ -->
  <rect x="292" y="68" width="88" height="66" fill="rgba(0, 102, 51, 0.10)"   rx="5" stroke="rgba(0, 51, 102, 0.22)"  stroke-width="1.5"/>
  <text x="336" y="88"  text-anchor="middle" font-family="Courier New" font-size="11" font-weight="900" fill="#006633">/etc</text>
  <text x="336" y="104" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5b6776">Configs</text>
  <text x="336" y="120" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5b6776">do sistema</text>

  <!-- /home center=432 x=388 -->
  <rect x="388" y="68" width="88" height="66" fill="rgba(11, 110, 128, 0.08)" rx="5" stroke="rgba(11, 110, 128, 0.22)"  stroke-width="1"/>
  <text x="432" y="88"  text-anchor="middle" font-family="Courier New" font-size="11" font-weight="900" fill="#0b6e80">/home</text>
  <text x="432" y="104" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5b6776">Diretórios</text>
  <text x="432" y="120" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5b6776">usuários</text>

  <!-- /proc center=528 x=484 ★ virtual -->
  <rect x="484" y="68" width="88" height="66" fill="rgba(106, 61, 168, 0.10)"  rx="5" stroke="rgba(106, 61, 168, 0.22)" stroke-width="1.5"/>
  <text x="528" y="88"  text-anchor="middle" font-family="Courier New" font-size="11" font-weight="900" fill="#6a3da8">/proc</text>
  <text x="528" y="104" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5b6776">Processos</text>
  <text x="528" y="120" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5b6776">(virtual)</text>

  <!-- /sys  center=624 x=580 ★ virtual -->
  <rect x="580" y="68" width="88" height="66" fill="rgba(106, 61, 168, 0.10)"  rx="5" stroke="rgba(106, 61, 168, 0.22)" stroke-width="1.5"/>
  <text x="624" y="88"  text-anchor="middle" font-family="Courier New" font-size="11" font-weight="900" fill="#6a3da8">/sys</text>
  <text x="624" y="104" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5b6776">Hardware</text>
  <text x="624" y="120" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5b6776">(virtual)</text>

  <!-- /usr  center=720 x=676 -->
  <rect x="676" y="68" width="88" height="66" fill="rgba(11, 110, 128, 0.08)" rx="5" stroke="rgba(11, 110, 128, 0.22)"  stroke-width="1"/>
  <text x="720" y="88"  text-anchor="middle" font-family="Courier New" font-size="11" font-weight="900" fill="#0b6e80">/usr</text>
  <text x="720" y="104" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5b6776">Programas</text>
  <text x="720" y="120" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5b6776">e libs</text>

  <!-- /var  center=816 x=772 ★ -->
  <rect x="772" y="68" width="88" height="66" fill="rgba(0, 102, 51, 0.10)"   rx="5" stroke="rgba(0, 51, 102, 0.22)"  stroke-width="1.5"/>
  <text x="816" y="88"  text-anchor="middle" font-family="Courier New" font-size="11" font-weight="900" fill="#006633">/var</text>
  <text x="816" y="104" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5b6776">Logs e</text>
  <text x="816" y="120" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5b6776">dados var.</text>

  <!-- /tmp  center=912 x=868 -->
  <rect x="868" y="68" width="88" height="66" fill="rgba(179, 38, 30, 0.07)" rx="5" stroke="rgba(179, 38, 30, 0.22)" stroke-width="1"/>
  <text x="912" y="88"  text-anchor="middle" font-family="Courier New" font-size="11" font-weight="900" fill="#b3261e">/tmp</text>
  <text x="912" y="104" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5b6776">Temporários</text>
  <text x="912" y="120" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5b6776">limpos boot</text>

  <!-- ── /etc SUBDIRS branch ── -->
  <!-- Connector: /etc center=336, bottom of L1=134 -->
  <line x1="336" y1="134" x2="336" y2="150" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1" stroke-dasharray="3,2"/>
  <!-- Horizontal branch: spans 5 L2 boxes centered at 116,222,328,434,540 -->
  <line x1="116" y1="150" x2="540" y2="150" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>
  <!-- Drops to L2 -->
  <line x1="116" y1="150" x2="116" y2="162" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>
  <line x1="222" y1="150" x2="222" y2="162" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>
  <line x1="328" y1="150" x2="328" y2="162" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>
  <line x1="434" y1="150" x2="434" y2="162" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>
  <line x1="540" y1="150" x2="540" y2="162" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>

  <!-- L2 /etc boxes (width=96, height=48, x=center-48) -->
  <rect x="68"  y="162" width="96" height="48" fill="rgba(0, 102, 51, 0.07)" rx="4" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>
  <text x="116" y="181" text-anchor="middle" font-family="Courier New" font-size="11" font-weight="700" fill="#006633">passwd</text>
  <text x="116" y="199" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5b6776">shadow · group</text>

  <rect x="174" y="162" width="96" height="48" fill="rgba(0, 102, 51, 0.07)" rx="4" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>
  <text x="222" y="181" text-anchor="middle" font-family="Courier New" font-size="11" font-weight="700" fill="#006633">network/</text>
  <text x="222" y="199" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5b6776">netplan/ iface</text>

  <rect x="280" y="162" width="96" height="48" fill="rgba(0, 102, 51, 0.07)" rx="4" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>
  <text x="328" y="181" text-anchor="middle" font-family="Courier New" font-size="11" font-weight="700" fill="#006633">ssh/</text>
  <text x="328" y="199" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5b6776">sshd_config</text>

  <rect x="386" y="162" width="96" height="48" fill="rgba(0, 102, 51, 0.07)" rx="4" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>
  <text x="434" y="181" text-anchor="middle" font-family="Courier New" font-size="11" font-weight="700" fill="#006633">hosts</text>
  <text x="434" y="199" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5b6776">resolv.conf</text>

  <rect x="492" y="162" width="96" height="48" fill="rgba(0, 102, 51, 0.07)" rx="4" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>
  <text x="540" y="181" text-anchor="middle" font-family="Courier New" font-size="11" font-weight="700" fill="#006633">fstab</text>
  <text x="540" y="199" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5b6776">crontab · sysctl</text>

  <!-- ── /var SUBDIRS branch ── -->
  <!-- Connector: /var center=816, bottom of L1=134 -->
  <line x1="816" y1="134" x2="816" y2="150" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1" stroke-dasharray="3,2"/>
  <!-- Horizontal branch: 3 L2 boxes centered at 720,816,912 -->
  <line x1="720" y1="150" x2="912" y2="150" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>
  <line x1="720" y1="150" x2="720" y2="162" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>
  <line x1="816" y1="150" x2="816" y2="162" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>
  <line x1="912" y1="150" x2="912" y2="162" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>

  <!-- L2 /var boxes (width=96, height=48) -->
  <rect x="672" y="162" width="96" height="48" fill="rgba(0, 102, 51, 0.07)" rx="4" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>
  <text x="720" y="181" text-anchor="middle" font-family="Courier New" font-size="11" font-weight="700" fill="#006633">log/</text>
  <text x="720" y="199" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5b6776">syslog · auth.log</text>

  <rect x="768" y="162" width="96" height="48" fill="rgba(0, 102, 51, 0.07)" rx="4" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>
  <text x="816" y="181" text-anchor="middle" font-family="Courier New" font-size="11" font-weight="700" fill="#006633">cache/</text>
  <text x="816" y="199" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5b6776">apt/ pip/</text>

  <rect x="864" y="162" width="96" height="48" fill="rgba(0, 102, 51, 0.07)" rx="4" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>
  <text x="912" y="181" text-anchor="middle" font-family="Courier New" font-size="11" font-weight="700" fill="#006633">spool/</text>
  <text x="912" y="199" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5b6776">mail · cron</text>

  <!-- ── LEGEND ── -->
  <rect x="10" y="358" width="940" height="62" fill="rgba(255, 255, 255, 0.70)" rx="6" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1"/>
  <text x="22" y="375" font-family="Courier New" font-size="11" font-weight="700" fill="#5b6776">Legenda:</text>
  <rect x="90"  y="365" width="12" height="12" fill="rgba(0, 102, 51, 0.15)" rx="2" stroke="rgba(0, 51, 102, 0.22)"  stroke-width="1"/>
  <text x="108" y="376" font-family="Courier New" font-size="10" fill="#5b6776">Configs/logs (mais usados em administração)</text>
  <rect x="380" y="365" width="12" height="12" fill="rgba(106, 61, 168, 0.12)" rx="2" stroke="rgba(106, 61, 168, 0.22)" stroke-width="1"/>
  <text x="398" y="376" font-family="Courier New" font-size="10" fill="#5b6776">Sistema de arquivos virtual (kernel)</text>
  <rect x="640" y="365" width="12" height="12" fill="rgba(11, 110, 128, 0.10)" rx="2" stroke="rgba(11, 110, 128, 0.22)" stroke-width="1"/>
  <text x="658" y="376" font-family="Courier New" font-size="10" fill="#5b6776">Binários / dados de sistema</text>
  <text x="22"  y="408" font-family="Courier New" font-size="10" fill="#5b6776">Arquivos virtuais em /proc e /sys não estão em disco - são gerados pelo kernel em tempo real e refletem o estado atual do sistema.</text>
</svg>
<figcaption>Fig. 2 - Hierarquia FHS com subdiretórios de /etc e /var mais relevantes para administração de redes.</figcaption>
</div>

<h4>Comandos explicados</h4>
<pre class="cmd"><code><span class="tok-prompt">$</span> <span class="tok-cmd">ls</span> <span class="tok-opt">-lah</span> <span class="tok-path">/</span>                          <span class="tok-comment"># Lista raiz com tamanhos legíveis</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">find</span> <span class="tok-path">/etc</span> <span class="tok-opt">-maxdepth</span> 1 <span class="tok-opt">-type</span> f <span class="tok-op">|</span> <span class="tok-cmd">head</span> <span class="tok-comment"># Arquivos diretos em /etc</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">cat</span> <span class="tok-path">/proc/net/if_inet6</span>              <span class="tok-comment"># Interfaces IPv6 via procfs virtual</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">ls</span> <span class="tok-path">/sys/class/net</span>                   <span class="tok-comment"># Interfaces de rede expostas pelo kernel</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">stat</span> <span class="tok-path">/etc/passwd</span>                    <span class="tok-comment"># Inode, permissões e timestamps de arquivo</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">df</span> <span class="tok-opt">-hT</span>                               <span class="tok-comment"># Sistemas de arquivos montados com tipo</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">mount</span> <span class="tok-op">|</span> <span class="tok-cmd">grep</span> <span class="tok-opt">-E</span> "proc|sys|dev"      <span class="tok-comment"># Confirma que /proc e /sys são virtuais</span></code></pre>

<div class="activity">
<h4>Atividade prática exigida</h4>
<ol>
  <li>Monte uma tabela com 12 diretórios, suas funções e um arquivo de exemplo em cada um.</li>
  <li>Identifique três arquivos em <code>/etc</code> relacionados a redes e explique cada um.</li>
  <li>Compare <code>/proc</code> e <code>/sys</code>: qual expõe processos? Qual expõe hardware?</li>
  <li>Execute <code>stat</code> em dois arquivos e explique cada campo do inode exibido.</li>
</ol>
<p><strong>Entrega:</strong> relatório Markdown com comando, saída, interpretação e conclusão.</p>
</div>
</article>

<!-- M1-A4 -->
<article class="lesson" id="m1-a4">
<div class="lesson-head"><span class="lesson-code">M1-A4</span><h3>Aula 1.4 - Navegação, arquivos, pipes e redirecionamento</h3></div>
<p class="objective"><strong>Objetivo:</strong> Usar o terminal com autonomia - pipes, redirecionamentos, manipulação de arquivos e documentação interna - sem depender de memorização mecânica.</p>

<div class="theory">
<h4>Teoria essencial</h4>
<ul>
  <li><strong>Caminho absoluto vs relativo:</strong> caminho absoluto começa em <code>/</code> e identifica o arquivo de forma única independentemente do diretório atual. Relativo parte do diretório corrente (<code>pwd</code>).</li>
  <li><strong>Redirecionamento:</strong> operadores que controlam fluxo de stdin (0), stdout (1) e stderr (2). Fundamentais para automação e scripts de rede.</li>
  <li><strong>Pipe (<code>|</code>):</strong> encadeia comandos: stdout de um é stdin do próximo. Permite filtrar, ordenar e analisar saídas de comandos sem criar arquivos intermediários.</li>
  <li><strong>Documentação interna:</strong> <code>man</code>, <code>info</code>, <code>--help</code>, <code>apropos</code> e <code>whatis</code> devem ser a primeira fonte de consulta - não a Internet - para construir autonomia técnica.</li>
</ul>
</div>

<h4>Operadores de redirecionamento</h4>
<table class="table">
<thead><tr><th>Operador</th><th>Significado</th><th>Exemplo</th></tr></thead>
<tbody>
<tr><td><code>&gt;</code></td><td>Redireciona stdout - cria/sobrescreve arquivo</td><td><code>ip addr show &gt; interfaces.txt</code></td></tr>
<tr><td><code>&gt;&gt;</code></td><td>Redireciona stdout - acrescenta ao arquivo</td><td><code>date &gt;&gt; audit.log</code></td></tr>
<tr><td><code>2&gt;</code></td><td>Redireciona stderr</td><td><code>find / -name x 2&gt;/dev/null</code></td></tr>
<tr><td><code>2&gt;&amp;1</code></td><td>Redireciona stderr para stdout</td><td><code>comando &gt; saida.txt 2&gt;&amp;1</code></td></tr>
<tr><td><code>&lt;</code></td><td>Redireciona stdin de arquivo</td><td><code>sort &lt; lista.txt</code></td></tr>
<tr><td><code>|</code></td><td>Pipe: stdout → stdin do próximo</td><td><code>ss -tulpen | grep 22</code></td></tr>
</tbody>
</table>

<div class="callout callout-tip">
<strong>Combinações poderosas para redes</strong>
<code>ss -tulpen | grep LISTEN | awk '{print $5, $7}'</code> - filtra portas em escuta e mostra endereço e processo.<br/>
<code>sudo grep "Failed password" /var/log/auth.log | grep -oP 'from \\K\\S+' | sort | uniq -c | sort -rn | head</code> - top IPs com falha de autenticação.
</div>

<h4>Comandos explicados</h4>
<pre class="cmd"><code><span class="tok-prompt">$</span> <span class="tok-cmd">pwd</span>                                 <span class="tok-comment"># Diretório corrente (Print Working Directory)</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">ls</span> <span class="tok-opt">-lah</span> <span class="tok-opt">--color=auto</span>              <span class="tok-comment"># Lista com tamanho, ocultos, cor</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">cd</span> <span class="tok-path">/var/log</span> <span class="tok-op">&amp;&amp;</span> <span class="tok-cmd">ls</span>               <span class="tok-comment"># Muda para /var/log e lista se sucesso</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">mkdir</span> <span class="tok-opt">-p</span> lab/{conf,logs,scripts}  <span class="tok-comment"># Cria estrutura de diretórios de uma vez</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">cp</span> <span class="tok-path">/etc/hosts</span> lab/conf/           <span class="tok-comment"># Copia arquivo preservando nome</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">grep</span> <span class="tok-opt">-n</span> "nameserver" <span class="tok-path">/etc/resolv.conf</span> <span class="tok-comment"># Busca com número de linha</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">wc</span> <span class="tok-opt">-l</span> <span class="tok-path">/var/log/syslog</span>              <span class="tok-comment"># Conta linhas do log</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">tail</span> <span class="tok-opt">-f</span> <span class="tok-path">/var/log/syslog</span>            <span class="tok-comment"># Monitora log em tempo real (Ctrl+C para sair)</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">man</span> <span class="tok-cmd">ip</span>                              <span class="tok-comment"># Manual completo do comando ip</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">apropos</span> "network interface"          <span class="tok-comment"># Busca páginas de manual por palavra-chave</span></code></pre>

<div class="callout callout-danger">
<strong>Cuidado - operações destrutivas</strong>
<code>rm -rf /caminho/errado</code> não tem confirmação e não tem lixeira. Em servidores, <code>rm</code>, <code>mv</code> e redirecionamento com <code>&gt;</code> podem apagar dados irrecuperáveis. Sempre confira o caminho antes de executar.
</div>

<div class="activity">
<h4>Atividade prática exigida</h4>
<ol>
  <li>Crie a estrutura <code>~/lab/{conf,logs,scripts}</code> e coloque um arquivo de exemplo em cada pasta.</li>
  <li>Use um pipe com <code>grep</code>, <code>sort</code> e <code>uniq -c</code> para analisar <code>/var/log/auth.log</code>.</li>
  <li>Use <code>man ls</code> para descobrir a opção que ordena por data de modificação.</li>
  <li>Explique a diferença entre <code>2&gt;/dev/null</code> e <code>&gt;/dev/null 2&gt;&amp;1</code>.</li>
</ol>
<p><strong>Entrega:</strong> relatório Markdown com comando, saída, interpretação e conclusão.</p>
</div>
</article>

<!-- avaliação m1 -->
</section>

<section class="module module-block" id="m2">
<div class="module-title"><span class="num">Módulo 2</span><h2>Administração Linux</h2></div>
<p class="lead">Usuários, grupos, permissões, processos, serviços, pacotes, logs e automação com cron - controle total do ambiente Linux.</p>
<div class="module-map">
  <a class="mini-card" href="#m2-a1"><strong>Aula 2.1 - Usuários, grupos e identidade</strong><span>UID, GID, /etc/passwd, /etc/shadow e princípio do menor privilégio.</span></a>
  <a class="mini-card" href="#m2-a2"><strong>Aula 2.2 - Permissões em arquivos</strong><span>rwx, octal, bits especiais (SUID, SGID, sticky), umask e ACLs.</span></a>
  <a class="mini-card" href="#m2-a3"><strong>Aula 2.3 - Processos e serviços</strong><span>Estados de processo, sinais, systemd, journald e cgroups.</span></a>
  <a class="mini-card" href="#m2-a4"><strong>Aula 2.4 - Pacotes, logs e cron</strong><span>apt/dnf, logrotate, journalctl e automação de tarefas.</span></a>
</div>

<!-- M2-A1 -->
<article class="lesson" id="m2-a1">
<div class="lesson-head"><span class="lesson-code">M2-A1</span><h3>Aula 2.1 - Usuários, grupos e identidade</h3></div>
<p class="objective"><strong>Objetivo:</strong> Entender como o Linux representa identidades e como UID/GID afetam acesso a arquivos, processos e serviços.</p>

<div class="theory">
<h4>Teoria essencial</h4>
<ul>
  <li><strong>UID (User ID):</strong> número inteiro que identifica unicamente um usuário no kernel. O kernel trabalha apenas com UIDs; nomes são resolvidos por bibliotecas. UID 0 = root.</li>
  <li><strong>GID (Group ID):</strong> análogo ao UID para grupos. Um usuário tem um GID primário e pode pertencer a vários grupos suplementares.</li>
  <li><strong>Contas de serviço (UIDs 1-999):</strong> criadas para daemons (www-data, sshd); o usuario nobody fica fora dessa faixa, no UID 65534. Não têm shell interativo (<code>/usr/sbin/nologin</code>) e não devem ter senha válida.</li>
  <li><strong>Contas de usuários (UIDs ≥ 1000):</strong> contas humanas com diretório home e shell válido.</li>
  <li><strong>Princípio do menor privilégio:</strong> cada processo, serviço e usuário deve ter apenas as permissões mínimas necessárias para sua função.</li>
</ul>
</div>

<h4>Estrutura dos arquivos de identidade</h4>
<div class="diagram">
/etc/passwd  - Contas de usuário (legível por todos)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
usuario : x : UID : GID : GECOS : home : shell
   │      │    │     │     │       │       │
   │      │    │     │     │       │       └─ /bin/bash ou /sbin/nologin
   │      │    │     │     │       └─ /home/usuario
   │      │    │     │     └─ descrição (nome completo, sala...)
   │      │    │     └─ GID primário
   │      │    └─ UID numérico
   │      └─ 'x' → senha está em /etc/shadow
   └─ nome de login

/etc/shadow  - Hashes de senha (apenas root)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
usuario : $6$salt$hash : last : min : max : warn : inactive : expire : :
           └─ $6$ = SHA-512; o padrao atual do Debian 12+ e do Ubuntu 22.04+ e o yescrypt ($y$)

/etc/group   - Grupos
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
grupo : x : GID : membro1,membro2</div>

<div class="callout callout-warn">
<strong>Atenção - /etc/shadow</strong>
<code>/etc/shadow</code> deve ter permissão 640 ou 000, legível apenas por root (ou grupo shadow). Contém hashes de senha - exposição permite ataque offline de dicionário. Verifique: <code>ls -l /etc/shadow</code> deve mostrar <code>-rw-r-----</code> ou <code>----------</code>.
</div>

<h4>Comandos explicados</h4>
<pre class="cmd"><code><span class="tok-prompt">$</span> <span class="tok-cmd">id</span>                                  <span class="tok-comment"># UID, GID primário e todos os grupos</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">id</span> www-data                         <span class="tok-comment"># Identidade de conta de serviço</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">getent</span> passwd <span class="tok-var">$USER</span>                <span class="tok-comment"># Linha de /etc/passwd do usuário atual</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">getent</span> group sudo                   <span class="tok-comment"># Membros do grupo sudo</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">groups</span>                              <span class="tok-comment"># Grupos do usuário atual</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">sudo</span> <span class="tok-opt">-l</span>                             <span class="tok-comment"># Permissões sudo disponíveis para o usuário</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">sudo</span> <span class="tok-cmd">useradd</span> <span class="tok-opt">-m</span> <span class="tok-opt">-s</span> /bin/bash aluno2 <span class="tok-comment"># Cria usuário com home e shell</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">sudo</span> <span class="tok-cmd">usermod</span> <span class="tok-opt">-aG</span> sudo aluno2       <span class="tok-comment"># Adiciona ao grupo sudo (Debian/Ubuntu)</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">sudo</span> <span class="tok-cmd">passwd</span> <span class="tok-opt">-l</span> aluno2              <span class="tok-comment"># Bloqueia só a senha (chave SSH continua válida)</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">sudo</span> <span class="tok-cmd">usermod</span> <span class="tok-opt">-L</span> <span class="tok-opt">-e</span> 1 aluno2        <span class="tok-comment"># Bloqueia a conta inteira, sem remover</span></code></pre>
<pre class="output"><code>uid=1000(aluno) gid=1000(aluno) groups=1000(aluno),4(adm),24(cdrom),27(sudo),30(dip)

aluno:x:1000:1000:Aluno de Redes,,,:/home/aluno:/bin/bash

uid=33(www-data) gid=33(www-data) groups=33(www-data)</code></pre>

<div class="activity">
<h4>Atividade prática exigida</h4>
<ol>
  <li>Liste UID, GID e grupos suplementares de sua conta. Identifique grupos privilegiados.</li>
  <li>Identifique 3 contas de serviço em <code>/etc/passwd</code> e explique o que cada daemon faz.</li>
  <li>Crie uma conta de laboratório, defina senha e verifique o hash gerado em <code>/etc/shadow</code>.</li>
  <li>Explique por que pertencer ao grupo <code>sudo</code> ou <code>wheel</code> é equivalente a ter acesso root.</li>
</ol>
<p><strong>Entrega:</strong> relatório Markdown com comando, saída, interpretação e conclusão.</p>
</div>
</article>

<!-- M2-A2 -->
<article class="lesson" id="m2-a2">
<div class="lesson-head"><span class="lesson-code">M2-A2</span><h3>Aula 2.2 - Permissões em arquivos e diretórios</h3></div>
<p class="objective"><strong>Objetivo:</strong> Dominar rwx, notação octal, bits especiais e entender como permissões se comportam de forma diferente em arquivos e diretórios.</p>

<div class="theory">
<h4>Teoria essencial</h4>
<ul>
  <li><strong>Modelo DAC (Discretionary Access Control):</strong> o dono do arquivo controla quem pode acessá-lo. O kernel avalia: dono → grupo → outros (em ordem, parando na primeira correspondência).</li>
  <li><strong>Em arquivo:</strong> <code>r</code> = ler conteúdo, <code>w</code> = modificar conteúdo, <code>x</code> = executar como programa.</li>
  <li><strong>Em diretório:</strong> <code>r</code> = listar nomes dos arquivos, <code>w</code> = criar/remover entradas (mais crítico que em arquivo!), <code>x</code> = traversar o caminho.</li>
  <li><strong>SUID (4):</strong> executável roda com UID do dono em vez do usuário chamador. Ex: <code>passwd</code> precisa de SUID para escrever em <code>/etc/shadow</code>.</li>
  <li><strong>SGID (2):</strong> em diretório, novos arquivos herdam o grupo do diretório - útil para colaboração.</li>
  <li><strong>Sticky bit (1):</strong> em diretório, só o dono pode remover seus próprios arquivos. Ex: <code>/tmp</code>.</li>
</ul>
</div>

<h4>Tabela de permissões octais</h4>
<table class="table">
<thead><tr><th>Octal</th><th>Binário</th><th>Permissão</th><th>Exemplo de uso</th></tr></thead>
<tbody>
<tr><td><strong>7</strong></td><td>111</td><td>rwx</td><td>Dono de diretório de projeto</td></tr>
<tr><td><strong>6</strong></td><td>110</td><td>rw-</td><td>Arquivo de configuração do dono</td></tr>
<tr><td><strong>5</strong></td><td>101</td><td>r-x</td><td>Script executável para grupo</td></tr>
<tr><td><strong>4</strong></td><td>100</td><td>r--</td><td>Arquivo público somente leitura</td></tr>
<tr><td><strong>3</strong></td><td>011</td><td>-wx</td><td>Raro; diretório de escrita sem listagem</td></tr>
<tr><td><strong>2</strong></td><td>010</td><td>-w-</td><td>Raro em prática</td></tr>
<tr><td><strong>1</strong></td><td>001</td><td>--x</td><td>Traversar diretório sem listar</td></tr>
<tr><td><strong>0</strong></td><td>000</td><td>---</td><td>Sem acesso</td></tr>
</tbody>
</table>

<div class="callout callout-info">
<strong>Conceito-chave: chmod 750</strong>
<code>chmod 750 projeto</code> → dono: rwx (7) | grupo: r-x (5) | outros: --- (0)<br/>
Interpretação: o dono pode tudo; o grupo pode ler e entrar; usuários fora do grupo não veem nada.
Uso comum: diretório de projeto compartilhado dentro de uma equipe.
</div>

<h4>Comandos explicados</h4>
<pre class="cmd"><code><span class="tok-prompt">$</span> <span class="tok-cmd">ls</span> <span class="tok-opt">-l</span> <span class="tok-path">/etc/passwd</span> <span class="tok-path">/etc/shadow</span>       <span class="tok-comment"># Compara permissões dos dois arquivos</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">chmod</span> 750 projeto                    <span class="tok-comment"># Define rwxr-x---</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">chmod</span> <span class="tok-opt">-R</span> u=rwX,g=rX,o= projeto/conf/  <span class="tok-comment"># Recursivo: X maiúsculo mantém o acesso às pastas</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">chown</span> aluno:turma projeto            <span class="tok-comment"># Altera dono e grupo</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">chmod</span> g+s projeto/                   <span class="tok-comment"># SGID: novos arquivos herdam grupo</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">chmod</span> +t <span class="tok-path">/tmp/compartilhado</span>        <span class="tok-comment"># Sticky bit: só dono remove seus arquivos</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">umask</span>                                <span class="tok-comment"># Máscara padrão (022 → arquivos 644, dirs 755)</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">find</span> <span class="tok-path">/</span> <span class="tok-opt">-perm</span> <span class="tok-opt">-4000</span> <span class="tok-opt">-type</span> f 2<span class="tok-op">&gt;</span><span class="tok-path">/dev/null</span> <span class="tok-op">|</span> <span class="tok-cmd">head</span> <span class="tok-comment"># Binários SUID no sistema</span></code></pre>
<pre class="output"><code>-rw-r--r-- 1 root root   2890 Jan 10 08:00 /etc/passwd
-rw-r----- 1 root shadow 1520 Jan 10 08:00 /etc/shadow

/usr/bin/passwd
/usr/bin/sudo
/usr/bin/su
/usr/bin/newgrp
/usr/bin/mount</code></pre>

<div class="callout callout-danger">
<strong>Risco - binários SUID</strong>
Cada binário SUID mal configurado é um vetor de escalonamento de privilégios. Um invasor com shell limitado pode usar um binário SUID vulnerável para obter root. Mantenha a lista de binários SUID mínima e auditada regularmente.
</div>

<div class="activity">
<h4>Atividade prática exigida</h4>
<ol>
  <li>Crie <code>empresa/{financeiro,rh,ti}</code> com grupos e permissões coerentes para cada setor.</li>
  <li>Aplique SGID ao diretório compartilhado e valide que novos arquivos herdam o grupo.</li>
  <li>Explique em que cenário o sticky bit em <code>/tmp</code> previne problemas entre usuários.</li>
  <li>Liste binários SUID e justifique quais são necessários e quais deveriam ser auditados.</li>
</ol>
<p><strong>Entrega:</strong> relatório Markdown com comando, saída, interpretação e conclusão.</p>
</div>
</article>

<!-- M2-A3 -->
<article class="lesson" id="m2-a3">
<div class="lesson-head"><span class="lesson-code">M2-A3</span><h3>Aula 2.3 - Processos e serviços</h3></div>
<p class="objective"><strong>Objetivo:</strong> Analisar processos, estados, sinais e serviços persistentes gerenciados pelo systemd.</p>

<div class="theory">
<h4>Teoria essencial</h4>
<ul>
  <li><strong>Processo:</strong> instância em execução de um programa. Cada processo tem PID único, PPID (pai), UID/GID (segurança) e descritores de arquivo abertos.</li>
  <li><strong>systemd (PID 1):</strong> init system moderno que gerencia todos os processos de usuário. Substituiu SysV init. Mantém unidades (units): <code>.service</code>, <code>.socket</code>, <code>.timer</code>, <code>.mount</code>, <code>.target</code>.</li>
  <li><strong>cgroups (Control Groups):</strong> mecanismo do kernel para agrupar processos e limitar uso de CPU, memória, I/O de disco e de rede por grupo. systemd usa cgroups internamente.</li>
  <li><strong>journald:</strong> daemon que coleta logs de todos os serviços, kernel e sistema de forma estruturada, com suporte a filtros poderosos.</li>
</ul>
</div>

<h4>Estados de processo no Linux</h4>
<div class="svg-wrap">
<svg role="img" aria-label="Fig. 3: Estados de processo no Linux" viewBox="0 0 680 220" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:680px;display:block;margin:0 auto;">
  <defs>
    <marker id="pa" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
      <polygon points="0 0,7 2.5,0 5" fill="#006633"/>
    </marker>
    <marker id="pa2" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
      <polygon points="0 0,7 2.5,0 5" fill="#5b6776"/>
    </marker>
  </defs>
  <rect width="680" height="220" fill="#ffffff" rx="10"/>
  <!-- Created -->
  <rect x="20"  y="85" width="90" height="40" fill="rgba(0, 102, 51, 0.12)" rx="7" stroke="rgba(0, 51, 102, 0.22)" stroke-width="1.5"/>
  <text x="65"  y="106" text-anchor="middle" font-family="Courier New" font-size="9" font-weight="900" fill="#006633">CRIADO</text>
  <text x="65"  y="118" text-anchor="middle" font-family="Courier New" font-size="7" fill="#5b6776">fork()</text>
  <!-- Ready -->
  <rect x="160" y="85" width="90" height="40" fill="rgba(11, 110, 128, 0.12)" rx="7" stroke="rgba(11, 110, 128, 0.22)" stroke-width="1.5"/>
  <text x="205" y="106" text-anchor="middle" font-family="Courier New" font-size="9" font-weight="900" fill="#0b6e80">PRONTO</text>
  <text x="205" y="118" text-anchor="middle" font-family="Courier New" font-size="7" fill="#5b6776">aguarda CPU</text>
  <!-- Running -->
  <rect x="300" y="85" width="90" height="40" fill="rgba(0, 102, 51, 0.20)" rx="7" stroke="rgba(0, 51, 102, 0.22)" stroke-width="2"/>
  <text x="345" y="106" text-anchor="middle" font-family="Courier New" font-size="9" font-weight="900" fill="#006633">RODANDO</text>
  <text x="345" y="118" text-anchor="middle" font-family="Courier New" font-size="7" fill="#5b6776">na CPU (R)</text>
  <!-- Sleeping -->
  <rect x="440" y="35" width="110" height="40" fill="rgba(11, 110, 128, 0.10)" rx="7" stroke="rgba(11, 110, 128, 0.22)" stroke-width="1"/>
  <text x="495" y="51" text-anchor="middle" font-family="Courier New" font-size="8" font-weight="700" fill="#0b6e80">DORMINDO</text>
  <text x="495" y="64" text-anchor="middle" font-family="Courier New" font-size="7" fill="#5b6776">interruptível S</text>
  <!-- Unint Sleep -->
  <rect x="440" y="135" width="110" height="40" fill="rgba(168, 80, 10, 0.10)" rx="7" stroke="rgba(168, 80, 10, 0.22)" stroke-width="1"/>
  <text x="495" y="151" text-anchor="middle" font-family="Courier New" font-size="8" font-weight="700" fill="#a8500a">ESPERANDO</text>
  <text x="495" y="164" text-anchor="middle" font-family="Courier New" font-size="7" fill="#5b6776">ininterrupt. D</text>
  <!-- Stopped -->
  <rect x="560" y="85" width="90" height="40" fill="rgba(168, 80, 10, 0.12)" rx="7" stroke="rgba(168, 80, 10, 0.22)" stroke-width="1.5"/>
  <text x="605" y="101" text-anchor="middle" font-family="Courier New" font-size="9" font-weight="900" fill="#a8500a">PARADO</text>
  <text x="605" y="116" text-anchor="middle" font-family="Courier New" font-size="7" fill="#5b6776">SIGSTOP (T)</text>
  <!-- Zombie -->
  <rect x="300" y="160" width="90" height="40" fill="rgba(179, 38, 30, 0.12)" rx="7" stroke="rgba(179, 38, 30, 0.22)" stroke-width="1.5"/>
  <text x="345" y="176" text-anchor="middle" font-family="Courier New" font-size="9" font-weight="900" fill="#b3261e">ZUMBI</text>
  <text x="345" y="189" text-anchor="middle" font-family="Courier New" font-size="7" fill="#5b6776">sem wait() Z</text>
  <!-- Arrows -->
  <line x1="110" y1="105" x2="158" y2="105" stroke="#003366" stroke-width="1.5" marker-end="url(#pa)"/>
  <line x1="250" y1="105" x2="298" y2="105" stroke="#003366" stroke-width="1.5" marker-end="url(#pa)"/>
  <line x1="390" y1="95" x2="438" y2="68"  stroke="#d9dee5" stroke-width="1" marker-end="url(#pa2)"/>
  <line x1="390" y1="115" x2="438" y2="148" stroke="#d9dee5" stroke-width="1" marker-end="url(#pa2)"/>
  <line x1="440" y1="59" x2="345" y2="85"  stroke="#d9dee5" stroke-width="1" stroke-dasharray="3,2" marker-end="url(#pa2)"/>
  <line x1="440" y1="155" x2="390" y2="130" stroke="#d9dee5" stroke-width="1" stroke-dasharray="3,2" marker-end="url(#pa2)"/>
  <line x1="390" y1="105" x2="558" y2="105" stroke="#a8500a" stroke-width="1" marker-end="url(#pa)"/>
  <line x1="345" y1="125" x2="345" y2="158" stroke="#b3261e" stroke-width="1" marker-end="url(#pa)"/>
</svg>
<figcaption>Fig. 3 - Estados de processo no Linux. Processos no estado D (uninterruptible sleep) geralmente aguardam I/O de disco ou rede - importante para diagnóstico de travamentos.</figcaption>
</div>

<h4>Sinais Unix importantes</h4>
<table class="sig-table">
<thead><tr><th>Sinal</th><th>Número</th><th>Comportamento padrão</th><th>Uso típico</th></tr></thead>
<tbody>
<tr><td>SIGHUP</td><td class="sig-num">1</td><td>Encerrar (ou recarregar config em daemons)</td><td><code>kill -HUP</code> para recarregar nginx/sshd sem parar</td></tr>
<tr><td>SIGINT</td><td class="sig-num">2</td><td>Interromper processo</td><td>Ctrl+C no terminal</td></tr>
<tr><td>SIGTERM</td><td class="sig-num">15</td><td>Encerrar controladamente (pode ser capturado)</td><td>Padrão de <code>kill PID</code> - processo pode limpar</td></tr>
<tr><td>SIGKILL</td><td class="sig-num">9</td><td>Encerrar imediatamente (não pode ser ignorado)</td><td>Último recurso - processo não pode limpar estado</td></tr>
<tr><td>SIGSTOP</td><td class="sig-num">19</td><td>Pausar processo (não pode ser ignorado)</td><td>Suspender processo temporariamente</td></tr>
<tr><td>SIGCONT</td><td class="sig-num">18</td><td>Continuar processo parado</td><td>Retomar processo suspenso por SIGSTOP</td></tr>
</tbody>
</table>

<h4>Comandos explicados</h4>
<pre class="cmd"><code><span class="tok-prompt">$</span> <span class="tok-cmd">ps</span> aux <span class="tok-op">|</span> <span class="tok-cmd">head</span> <span class="tok-opt">-15</span>                 <span class="tok-comment"># Lista processos com usuário, CPU e memória</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">ps</span> <span class="tok-opt">-eo</span> pid,ppid,user,stat,cmd <span class="tok-op">|</span> <span class="tok-cmd">head</span> <span class="tok-comment"># Formato customizado</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">pgrep</span> <span class="tok-opt">-a</span> sshd                      <span class="tok-comment"># PID(s) do processo sshd</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">systemctl</span> status ssh               <span class="tok-comment"># Estado do serviço SSH</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">systemctl</span> <span class="tok-opt">--type=service</span> <span class="tok-opt">--state=running</span> <span class="tok-comment"># Todos os serviços ativos</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">journalctl</span> <span class="tok-opt">-u</span> ssh <span class="tok-opt">--since</span> today    <span class="tok-comment"># Logs do serviço SSH de hoje</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">kill</span> <span class="tok-opt">-TERM</span> 1234                    <span class="tok-comment"># Encerramento controlado (PID 1234)</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">kill</span> <span class="tok-opt">-9</span> 1234                       <span class="tok-comment"># Encerramento forçado - só se -TERM falhar</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">systemctl</span> list-units <span class="tok-opt">--failed</span>      <span class="tok-comment"># Serviços com falha</span></code></pre>

<div class="activity">
<h4>Atividade prática exigida</h4>
<ol>
  <li>Liste todos os processos em estado <code>D</code> (uninterruptible sleep) e explique o que pode causá-los.</li>
  <li>Escolha um serviço instalado, verifique status, logs e dependências com <code>systemctl show</code>.</li>
  <li>Explique por que usar <code>kill -9</code> indiscriminadamente é ruim em servidores de banco de dados.</li>
  <li>Identifique o serviço de rede ativo (ssh, nginx, etc.) e verifique se ele reinicia automaticamente (<code>Restart=</code> na unit).</li>
</ol>
<p><strong>Entrega:</strong> relatório Markdown com comando, saída, interpretação e conclusão.</p>
</div>
</article>

<!-- M2-A4 -->
<article class="lesson" id="m2-a4">
<div class="lesson-head"><span class="lesson-code">M2-A4</span><h3>Aula 2.4 - Pacotes, logs e automação com cron</h3></div>
<p class="objective"><strong>Objetivo:</strong> Administrar instalação, atualização e diagnóstico de pacotes, interpretar logs e automatizar tarefas periódicas sem quebrar o sistema.</p>

<div class="theory">
<h4>Teoria essencial</h4>
<ul>
  <li><strong>Gerenciador de pacotes:</strong> resolve dependências, verifica integridade (assinatura GPG) e mantém banco de dados local do que está instalado. <code>apt</code> (Debian/Ubuntu) e <code>dnf</code>/<code>yum</code> (RHEL/Fedora) são os principais.</li>
  <li><strong>Ciclo de atualização:</strong> em servidores de produção, atualizações devem ter janela de manutenção, testes em staging e plano de rollback - não só <code>apt upgrade -y</code>.</li>
  <li><strong>logrotate:</strong> rotaciona, comprime e expira arquivos de log automaticamente, prevenindo que <code>/var/log</code> encha o disco.</li>
  <li><strong>cron:</strong> agendador de tarefas. Sintaxe de 5 campos: minuto hora dia-do-mês mês dia-da-semana. <code>systemd timers</code> é a alternativa moderna.</li>
</ul>
</div>

<h4>Comparação apt vs dnf</h4>
<table class="table">
<thead><tr><th>Operação</th><th>apt (Debian/Ubuntu)</th><th>dnf (RHEL/Fedora)</th></tr></thead>
<tbody>
<tr><td>Atualizar índice</td><td><code>apt update</code></td><td><code>dnf check-update</code></td></tr>
<tr><td>Instalar pacote</td><td><code>apt install NOME</code></td><td><code>dnf install NOME</code></td></tr>
<tr><td>Remover pacote</td><td><code>apt remove NOME</code></td><td><code>dnf remove NOME</code></td></tr>
<tr><td>Atualizar sistema</td><td><code>apt upgrade</code></td><td><code>dnf upgrade</code></td></tr>
<tr><td>Buscar pacote</td><td><code>apt search NOME</code></td><td><code>dnf search NOME</code></td></tr>
<tr><td>Info do pacote</td><td><code>apt show NOME</code></td><td><code>dnf info NOME</code></td></tr>
<tr><td>Listar instalados</td><td><code>dpkg -l</code></td><td><code>rpm -qa</code></td></tr>
<tr><td>Qual pacote tem arquivo</td><td><code>dpkg -S /caminho</code></td><td><code>rpm -qf /caminho</code></td></tr>
</tbody>
</table>

<h4>Sintaxe do crontab</h4>
<div class="diagram">
┌──── minuto    (0-59)
│  ┌─── hora      (0-23)
│  │  ┌── dia do mês (1-31)
│  │  │  ┌─ mês      (1-12)
│  │  │  │  ┌ dia da semana (0-7, 0=Dom)
│  │  │  │  │
*  *  *  *  *  /comando/a/executar

Exemplos:
0  2  *  *  *  /usr/bin/rsync -av /dados /backup     # todos os dias 02:00
*/5 * *  *  *  /usr/local/bin/check_iface.sh         # a cada 5 minutos
0  0  1  *  *  /usr/bin/apt-get update               # 1º dia do mês 00:00 (só o índice)</div>

<h4>Comandos explicados</h4>
<pre class="cmd"><code><span class="tok-prompt">$</span> <span class="tok-cmd">sudo</span> <span class="tok-cmd">apt</span> update <span class="tok-op">&amp;&amp;</span> <span class="tok-cmd">apt</span> list <span class="tok-opt">--upgradable</span> <span class="tok-comment"># Atualiza índice e lista o que pode ser atualizado</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">dpkg</span> <span class="tok-opt">--verify</span>                        <span class="tok-comment"># Verifica integridade dos pacotes instalados</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">journalctl</span> <span class="tok-opt">-p</span> warning <span class="tok-opt">--since</span> today  <span class="tok-comment"># Avisos e erros desde hoje</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">journalctl</span> <span class="tok-opt">-u</span> ssh <span class="tok-opt">-n</span> 50 <span class="tok-opt">--no-pager</span>  <span class="tok-comment"># Últimas 50 linhas do log SSH</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">du</span> <span class="tok-opt">-sh</span> <span class="tok-path">/var/log</span><span class="tok-path">/*</span> <span class="tok-op">|</span> <span class="tok-cmd">sort</span> <span class="tok-opt">-rh</span> <span class="tok-op">|</span> <span class="tok-cmd">head</span> <span class="tok-comment"># Maiores arquivos de log</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">crontab</span> <span class="tok-opt">-l</span>                           <span class="tok-comment"># Lista crontab do usuário atual</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">crontab</span> <span class="tok-opt">-e</span>                           <span class="tok-comment"># Edita crontab do usuário atual</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">cat</span> <span class="tok-path">/etc/cron.d/</span>*                    <span class="tok-comment"># Crontabs de sistema e de pacotes</span></code></pre>

<div class="callout callout-warn">
<strong>Atenção - atualização em produção</strong>
Nunca execute <code>apt upgrade</code> diretamente em servidor de produção sem: (1) testar antes em staging, (2) fazer backup/snapshot, (3) ler o changelog dos pacotes críticos (kernel, bibliotecas SSL, banco de dados), (4) ter plano de rollback definido.
</div>

<div class="activity">
<h4>Atividade prática exigida</h4>
<ol>
  <li>Liste pacotes atualizáveis e identifique quais são críticos (kernel, openssl, openssh).</li>
  <li>Crie um crontab que faça backup de <code>/etc</code> toda noite às 03:00 para <code>/backup/etc-AAAA-MM-DD/</code>.</li>
  <li>Identifique os 5 maiores arquivos de log e proponha política de logrotate para eles.</li>
  <li>Explique os riscos de atualizar OpenSSL em um servidor SSH ativo.</li>
</ol>
<p><strong>Entrega:</strong> relatório Markdown com comando, saída, interpretação e conclusão.</p>
</div>
</article>

<!-- avaliação m2 -->
</section>

<section class="module module-block" id="m3">
<div class="module-title"><span class="num">Módulo 3</span><h2>Linux para Redes</h2></div>
<p class="lead">Interfaces, TCP/IP, portas, DNS, rotas, diagnóstico e captura de tráfego - tudo com método e evidência técnica.</p>
<div class="module-map">
  <a class="mini-card" href="#m3-a1"><strong>Aula 3.1 - Interfaces, endereços e modelo TCP/IP</strong><span>Relacionar comandos Linux com camadas e estado real das interfaces.</span></a>
  <a class="mini-card" href="#m3-a2"><strong>Aula 3.2 - Portas, sockets e serviços de rede</strong><span>Identificar processos ouvindo portas e a superfície de ataque exposta.</span></a>
  <a class="mini-card" href="#m3-a3"><strong>Aula 3.3 - DNS e resolução de nomes</strong><span>Diagnosticar falhas separando IP, DNS e aplicação.</span></a>
  <a class="mini-card" href="#m3-a4"><strong>Aula 3.4 - Rotas, troubleshooting e captura</strong><span>Método completo: interface → IP → rota → DNS → porta → aplicação.</span></a>
</div>

<!-- M3-A1 -->
<article class="lesson" id="m3-a1">
<div class="lesson-head"><span class="lesson-code">M3-A1</span><h3>Aula 3.1 - Interfaces, endereços e modelo TCP/IP</h3></div>
<p class="objective"><strong>Objetivo:</strong> Relacionar comandos Linux com camadas do modelo TCP/IP e verificar o estado real das interfaces de rede.</p>
<div class="theory"><h4>Teoria essencial</h4><ul>
<li><strong>Interface de rede:</strong> ponto de conexão lógica ou física com a rede. Cada interface tem nome, endereço MAC (L2), endereço IP (L3) e estado (UP/DOWN).</li>
<li><strong>Nomenclatura moderna (Predictable Network Interface Names):</strong> <code>enp3s0</code> = Ethernet, bus PCI 3, slot 0. <code>wlp2s0</code> = Wireless, PCI 2, slot 0. <code>lo</code> = loopback. Evita renomeação ao trocar hardware.</li>
<li><strong>iproute2:</strong> pacote moderno (<code>ip</code>, <code>ss</code>, <code>tc</code>) que substituiu net-tools (<code>ifconfig</code>, <code>netstat</code>, <code>route</code>). Mais preciso e mantido ativamente.</li>
<li><strong>NetworkManager vs systemd-networkd:</strong> em desktops/laptops, NetworkManager gerencia conexões dinamicamente. Em servidores, systemd-networkd ou arquivos estáticos (<code>/etc/network/</code>, <code>/etc/netplan/</code>) são preferíveis por previsibilidade.</li>
</ul></div>

<h4>Diagrama: Modelo TCP/IP com comandos Linux por camada</h4>
<div class="svg-wrap">
<svg role="img" aria-label="Fig. 4: Modelo TCP/IP de 4 camadas com ferramentas Linux correspondentes" viewBox="0 0 720 370" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:720px;display:block;margin:0 auto;">
  <rect width="720" height="370" fill="#010403" rx="10"/>
  <text x="360" y="22" text-anchor="middle" font-family="Courier New" font-size="10" font-weight="900" fill="#d4f7e0" letter-spacing="1">MODELO TCP/IP - CAMADAS E COMANDOS LINUX</text>
  <!-- Layer boxes (left) and command boxes (right) -->
  <!-- L4 Application -->
  <rect x="8"   y="32"  width="200" height="80" fill="rgba(199,146,234,.08)" rx="7" stroke="rgba(199,146,234,.4)" stroke-width="1.5"/>
  <text x="108" y="50"  text-anchor="middle" font-family="Courier New" font-size="10" font-weight="900" fill="#c792ea">4. APLICAÇÃO</text>
  <text x="108" y="64"  text-anchor="middle" font-family="Courier New" font-size="8"  fill="#8ec9a4">HTTP/S · DNS · SSH · SMTP</text>
  <text x="108" y="77"  text-anchor="middle" font-family="Courier New" font-size="8"  fill="#8ec9a4">FTP · SNMP · NTP · BGP</text>
  <text x="108" y="90"  text-anchor="middle" font-family="Courier New" font-size="8"  fill="#8ec9a4">Dados / Mensagens</text>
  <rect x="215"  y="32"  width="498" height="80" fill="rgba(199,146,234,.04)" rx="7" stroke="rgba(199,146,234,.2)" stroke-width="1"/>
  <text x="225" y="50"  text-anchor="start" font-family="Courier New" font-size="8" font-weight="700" fill="#c792ea">curl -I https://host</text>
  <text x="225" y="63"  text-anchor="start" font-family="Courier New" font-size="8" font-weight="700" fill="#c792ea">dig / host / nslookup</text>
  <text x="225" y="76"  text-anchor="start" font-family="Courier New" font-size="8" font-weight="700" fill="#c792ea">ssh user@host</text>
  <text x="225" y="89"  text-anchor="start" font-family="Courier New" font-size="8" font-weight="700" fill="#c792ea" textLength="196" lengthAdjust="spacingAndGlyphs">openssl s_client -connect host:443</text>
  <text x="430" y="50"  text-anchor="start" font-family="Courier New" font-size="8" font-weight="700" fill="#c792ea">wget -q -O- URL</text>
  <text x="430" y="63"  text-anchor="start" font-family="Courier New" font-size="8" font-weight="700" fill="#c792ea">nmap -sV host</text>
  <text x="430" y="76"  text-anchor="start" font-family="Courier New" font-size="8" font-weight="700" fill="#c792ea">nc -zv host port</text>
  <text x="430" y="89"  text-anchor="start" font-family="Courier New" font-size="8" font-weight="700" fill="#c792ea">snmpwalk / ntpdate</text>
  <!-- L3 Transport -->
  <rect x="8"   y="122" width="200" height="65" fill="rgba(100,210,255,.08)" rx="7" stroke="rgba(100,210,255,.4)" stroke-width="1.5"/>
  <text x="108" y="140" text-anchor="middle" font-family="Courier New" font-size="10" font-weight="900" fill="#64d2ff">3. TRANSPORTE</text>
  <text x="108" y="154" text-anchor="middle" font-family="Courier New" font-size="8"  fill="#8ec9a4">TCP · UDP · SCTP</text>
  <text x="108" y="167" text-anchor="middle" font-family="Courier New" font-size="8"  fill="#8ec9a4">Portas · Segmentos · Fluxo</text>
  <rect x="215"  y="122" width="498" height="65" fill="rgba(100,210,255,.04)" rx="7" stroke="rgba(100,210,255,.2)" stroke-width="1"/>
  <text x="225" y="140" text-anchor="start" font-family="Courier New" font-size="8" font-weight="700" fill="#94e3ff">ss -tulpen</text>
  <text x="225" y="153" text-anchor="start" font-family="Courier New" font-size="8" font-weight="700" fill="#94e3ff">ss -tan state established</text>
  <text x="225" y="166" text-anchor="start" font-family="Courier New" font-size="8" font-weight="700" fill="#94e3ff">lsof -i :80</text>
  <text x="430" y="140" text-anchor="start" font-family="Courier New" font-size="8" font-weight="700" fill="#94e3ff">tcpdump port 443</text>
  <text x="430" y="153" text-anchor="start" font-family="Courier New" font-size="8" font-weight="700" fill="#94e3ff">nc -l -p 8080</text>
  <text x="430" y="166" text-anchor="start" font-family="Courier New" font-size="8" font-weight="700" fill="#94e3ff">cat /proc/net/tcp</text>
  <!-- L2 Internet -->
  <rect x="8"   y="197" width="200" height="65" fill="rgba(255,209,102,.07)" rx="7" stroke="rgba(255,209,102,.38)" stroke-width="1.5"/>
  <text x="108" y="215" text-anchor="middle" font-family="Courier New" font-size="10" font-weight="900" fill="#ffd166">2. INTERNET</text>
  <text x="108" y="229" text-anchor="middle" font-family="Courier New" font-size="8"  fill="#8ec9a4">IP · ICMP · ARP</text>
  <text x="108" y="242" text-anchor="middle" font-family="Courier New" font-size="8"  fill="#8ec9a4">Endereço lógico · Roteamento</text>
  <rect x="215"  y="197" width="498" height="65" fill="rgba(255,209,102,.03)" rx="7" stroke="rgba(255,209,102,.18)" stroke-width="1"/>
  <text x="225" y="215" text-anchor="start" font-family="Courier New" font-size="8" font-weight="700" fill="#ffd166">ip addr show</text>
  <text x="225" y="228" text-anchor="start" font-family="Courier New" font-size="8" font-weight="700" fill="#ffd166">ip route show</text>
  <text x="225" y="241" text-anchor="start" font-family="Courier New" font-size="8" font-weight="700" fill="#ffd166">ping -c4 8.8.8.8</text>
  <text x="430" y="215" text-anchor="start" font-family="Courier New" font-size="8" font-weight="700" fill="#ffd166">ip route get X.X.X.X</text>
  <text x="430" y="228" text-anchor="start" font-family="Courier New" font-size="8" font-weight="700" fill="#ffd166">traceroute host</text>
  <text x="430" y="241" text-anchor="start" font-family="Courier New" font-size="8" font-weight="700" fill="#ffd166">mtr host</text>
  <!-- L1 Link -->
  <rect x="8"   y="272" width="200" height="65" fill="rgba(57,255,122,.08)" rx="7" stroke="rgba(57,255,122,.38)" stroke-width="1.5"/>
  <text x="108" y="290" text-anchor="middle" font-family="Courier New" font-size="10" font-weight="900" fill="#39ff7a">1. ACESSO À REDE</text>
  <text x="108" y="304" text-anchor="middle" font-family="Courier New" font-size="8"  fill="#8ec9a4">Ethernet · Wi-Fi · Fibra</text>
  <text x="108" y="317" text-anchor="middle" font-family="Courier New" font-size="8"  fill="#8ec9a4">MAC · Frame · Bits</text>
  <rect x="215"  y="272" width="498" height="65" fill="rgba(57,255,122,.03)" rx="7" stroke="rgba(57,255,122,.15)" stroke-width="1"/>
  <text x="225" y="290" text-anchor="start" font-family="Courier New" font-size="8" font-weight="700" fill="#39ff7a">ip link show</text>
  <text x="225" y="303" text-anchor="start" font-family="Courier New" font-size="8" font-weight="700" fill="#39ff7a">ethtool enp0s8</text>
  <text x="225" y="316" text-anchor="start" font-family="Courier New" font-size="8" font-weight="700" fill="#39ff7a">tcpdump -i enp0s8 -c 20</text>
  <text x="430" y="290" text-anchor="start" font-family="Courier New" font-size="8" font-weight="700" fill="#39ff7a">ip neigh show</text>
  <text x="430" y="303" text-anchor="start" font-family="Courier New" font-size="8" font-weight="700" fill="#39ff7a">cat /sys/class/net/enp0s8/address</text>
  <text x="430" y="316" text-anchor="start" font-family="Courier New" font-size="8" font-weight="700" fill="#39ff7a">arp -n</text>
  <!-- Vertical connector line -->
  <line x1="108" y1="112" x2="108" y2="122" stroke="#5a8f6e" stroke-width="1" stroke-dasharray="3,2"/>
  <line x1="108" y1="187" x2="108" y2="197" stroke="#5a8f6e" stroke-width="1" stroke-dasharray="3,2"/>
  <line x1="108" y1="262" x2="108" y2="272" stroke="#5a8f6e" stroke-width="1" stroke-dasharray="3,2"/>
  <!-- Legend -->
  <text x="8" y="355" text-anchor="start" font-family="Courier New" font-size="7" fill="#5a8f6e">Esquerda: camada e protocolos. Direita: comandos Linux por camada.</text>
</svg>
<figcaption>Fig. 4 - Modelo TCP/IP de 4 camadas com ferramentas Linux correspondentes. Diagnóstico eficiente começa na camada mais baixa (L1) e sobe até a aplicação.</figcaption>
</div>

<h4>Comandos explicados</h4>
<pre class="cmd"><code><span class="tok-prompt">$</span> <span class="tok-cmd">ip</span> addr show                        <span class="tok-comment"># Endereços de todas as interfaces</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">ip</span> <span class="tok-opt">-brief</span> addr                      <span class="tok-comment"># Resumo compacto: interface | estado | IPs</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">ip</span> link show                        <span class="tok-comment"># Estado de enlace (UP/DOWN/LOWER_UP)</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">ip</span> link show dev enp0s8               <span class="tok-comment"># Detalhes de interface específica</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">ethtool</span> enp0s8                        <span class="tok-comment"># Velocidade, duplex, autoneg da interface</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">cat</span> <span class="tok-path">/sys/class/net/enp0s8/operstate</span>   <span class="tok-comment"># Estado operacional via sysfs</span></code></pre>
<pre class="output"><code>enp0s8             UP   192.168.100.1/24 fe80::a00:27ff:fe12:3456/64
lo               UNKNOWN 127.0.0.1/8 ::1/128

2: enp0s8: &lt;BROADCAST,MULTICAST,UP,LOWER_UP&gt; mtu 1500 qdisc pfifo_fast state UP
    link/ether 08:00:27:12:34:56 brd ff:ff:ff:ff:ff:ff
    inet 192.168.100.1/24 brd 192.168.100.255 scope global enp0s8
    inet6 fe80::a00:27ff:fe12:3456/64 scope link</code></pre>
<div class="callout callout-info">
<strong>Conceito-chave: LOWER_UP vs UP</strong>
<code>UP</code> indica que a interface está habilitada por software. <code>LOWER_UP</code> indica que o link físico está detectado (cabo conectado, sinal de rádio presente). Um servidor pode estar UP sem LOWER_UP - cabo desconectado ou porta do switch desligada.
</div>
<div class="activity"><h4>Atividade prática exigida</h4><ol>
<li>Identifique interface principal, IP, máscara CIDR, MAC e estado UP/DOWN/LOWER_UP.</li>
<li>Explique a diferença entre a interface <code>lo</code> e uma interface física/virtual.</li>
<li>Relacione cada comando usado com a camada do modelo TCP/IP que ele opera.</li>
<li>Verifique velocidade e modo duplex da interface com <code>ethtool</code> e explique o impacto de half-duplex.</li>
</ol><p><strong>Entrega:</strong> relatório Markdown com comando, saída, interpretação e conclusão.</p></div>
</article>

<!-- M3-A2 -->
<article class="lesson" id="m3-a2">
<div class="lesson-head"><span class="lesson-code">M3-A2</span><h3>Aula 3.2 - Portas, sockets e serviços de rede</h3></div>
<p class="objective"><strong>Objetivo:</strong> Identificar processos que escutam portas, entender a superfície de ataque exposta e correlacionar socket com serviço.</p>
<div class="theory"><h4>Teoria essencial</h4><ul>
<li><strong>Socket:</strong> endpoint de comunicação identificado pela quíntupla: <em>protocolo + IP local + porta local + IP remoto + porta remota</em>. Um socket em estado LISTEN tem IP/porta remota indefinidos.</li>
<li><strong>Porta bem conhecida (well-known, 0-1023):</strong> reservada para serviços padrão, exige root ou a capability <code>CAP_NET_BIND_SERVICE</code> para binding.</li>
<li><strong>Porta registrada (1024-49151):</strong> aplicações de usuário. <strong>Porta efêmera:</strong> atribuída automaticamente pelo kernel para o lado cliente da conexão. A IANA reserva 49152-65535, mas o Linux usa 32768-60999 por padrão (<code>sysctl net.ipv4.ip_local_port_range</code>).</li>
<li><strong>ss substituiu netstat:</strong> <code>ss</code> do pacote iproute2 consulta o kernel por netlink (<code>sock_diag</code>), sem ler <code>/proc/net/tcp</code>, é mais rápido e mostra mais informações. <code>netstat</code> é legado e pode não estar instalado.</li>
</ul></div>

<h4>Portas de rede mais importantes para engenheiros</h4>
<table class="table">
<thead><tr><th>Porta</th><th>Protocolo</th><th>Serviço</th><th>Relevância para redes</th></tr></thead>
<tbody>
<tr><td><span class="port-badge">22</span></td><td>TCP</td><td>SSH</td><td>Administração remota segura - sempre monitorar tentativas de acesso</td></tr>
<tr><td><span class="port-badge">23</span></td><td>TCP</td><td>Telnet</td><td>Legado e inseguro - jamais usar em produção</td></tr>
<tr><td><span class="port-badge">25</span></td><td>TCP</td><td>SMTP</td><td>Transferência de e-mail entre servidores</td></tr>
<tr><td><span class="port-badge">53</span></td><td>TCP/UDP</td><td>DNS</td><td>Resolução de nomes - crítico para toda comunicação</td></tr>
<tr><td><span class="port-badge">67/68</span></td><td>UDP</td><td>DHCP</td><td>Atribuição dinâmica de endereços IP</td></tr>
<tr><td><span class="port-badge">80</span></td><td>TCP</td><td>HTTP</td><td>Web sem criptografia - evitar para dados sensíveis</td></tr>
<tr><td><span class="port-badge">123</span></td><td>UDP</td><td>NTP</td><td>Sincronização de tempo - crítico para logs e certificados</td></tr>
<tr><td><span class="port-badge">161/162</span></td><td>UDP</td><td>SNMP</td><td>Monitoramento de dispositivos de rede</td></tr>
<tr><td><span class="port-badge">443</span></td><td>TCP</td><td>HTTPS</td><td>Web com TLS - padrão para produção</td></tr>
<tr><td><span class="port-badge">514</span></td><td>UDP/TCP</td><td>Syslog</td><td>Log centralizado de dispositivos de rede</td></tr>
<tr><td><span class="port-badge">3306</span></td><td>TCP</td><td>MySQL</td><td>Banco de dados - nunca expor à internet</td></tr>
<tr><td><span class="port-badge">179</span></td><td>TCP</td><td>BGP</td><td>Roteamento entre sistemas autônomos (ASN)</td></tr>
</tbody>
</table>

<h4>Comandos explicados</h4>
<pre class="cmd"><code><span class="tok-prompt">$</span> <span class="tok-cmd">sudo</span> <span class="tok-cmd">ss</span> <span class="tok-opt">-tulpen</span>                          <span class="tok-comment"># TCP+UDP em escuta, processos, usuário, socket</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">ss</span> <span class="tok-opt">-tan</span> state established            <span class="tok-comment"># Conexões TCP ativas estabelecidas</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">ss</span> <span class="tok-opt">-s</span>                                <span class="tok-comment"># Resumo estatístico de todos os sockets</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">lsof</span> <span class="tok-opt">-i</span> :22                          <span class="tok-comment"># Processos usando porta 22</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">systemctl</span> <span class="tok-opt">--type=service</span> <span class="tok-opt">--state=running</span> <span class="tok-comment"># Serviços ativos</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">grep</span> <span class="tok-opt">-w</span> "ssh" <span class="tok-path">/etc/services</span>        <span class="tok-comment"># Confirma porta padrão do SSH</span></code></pre>
<pre class="output"><code>Netid  State   Recv-Q  Send-Q  Local Address:Port   Peer Address:Port  Process
tcp    LISTEN  0       128     0.0.0.0:22            0.0.0.0:*         users:(("sshd",pid=892,fd=3))
tcp    LISTEN  0       511     0.0.0.0:80            0.0.0.0:*         users:(("nginx",pid=1024,fd=6))
udp    UNCONN  0       0       127.0.0.53:53         0.0.0.0:*         users:(("systemd-resolve",pid=512,fd=12))</code></pre>
<div class="callout callout-warn">
<strong>Atenção - superfície de ataque</strong>
Cada porta em LISTEN é um ponto de entrada potencial. Servidores mínimos devem expor apenas as portas necessárias. Verifique periodicamente com <code>ss -tulpen</code> se há novos serviços que não deveriam estar ouvindo - isso pode indicar comprometimento.
</div>
<div class="activity"><h4>Atividade prática exigida</h4><ol>
<li>Identifique todas as portas em escuta e associe cada uma a um serviço/processo.</li>
<li>Defina quais portas são aceitáveis em servidor mínimo (só SSH) e quais devem ser removidas.</li>
<li>Verifique se algum serviço está ouvindo em 0.0.0.0 quando deveria ouvir só em 127.0.0.1.</li>
<li>Explique a diferença entre um serviço ouvindo em 0.0.0.0 vs 127.0.0.1.</li>
</ol><p><strong>Entrega:</strong> relatório Markdown com comando, saída, interpretação e conclusão.</p></div>
</article>

<!-- M3-A3 -->
<article class="lesson" id="m3-a3">
<div class="lesson-head"><span class="lesson-code">M3-A3</span><h3>Aula 3.3 - DNS e resolução de nomes</h3></div>
<p class="objective"><strong>Objetivo:</strong> Diagnosticar problemas de resolução separando conectividade IP, DNS e aplicação. Entender o fluxo completo da resolução recursiva.</p>
<div class="theory"><h4>Teoria essencial</h4><ul>
<li><strong>DNS (Domain Name System):</strong> sistema hierárquico distribuído que traduz nomes legíveis (www.unb.br) em endereços IP e outros registros.</li>
<li><strong>Fluxo de resolução:</strong> <code>/etc/hosts</code> → stub resolver com cache (127.0.0.53) → resolver recursivo (ISP/8.8.8.8). Sem resposta em cache, o resolver recursivo pergunta à raiz, depois ao TLD e por fim ao servidor autoritativo do domínio.</li>
<li><strong>/etc/nsswitch.conf:</strong> define a ordem de consulta para resolução de nomes. Linha típica: <code>hosts: files dns</code> - verifica <code>/etc/hosts</code> antes do DNS.</li>
<li><strong>Falha de DNS ≠ falha de rede:</strong> <code>ping 8.8.8.8</code> pode funcionar (IP ok) enquanto <code>ping google.com</code> falha (DNS com problema) - diagnóstico deve separar as duas camadas.</li>
</ul></div>

<h4>Diagrama: Fluxo de resolução DNS recursiva</h4>
<div class="svg-wrap">
<svg role="img" aria-label="Fig. 5: Fluxo de resolução DNS recursiva" viewBox="0 0 720 260" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:720px;display:block;margin:0 auto;">
  <defs>
    <marker id="da" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto"><polygon points="0 0,6 2.5,0 5" fill="#39ff7a"/></marker>
    <marker id="dr" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto"><polygon points="0 0,6 2.5,0 5" fill="#ffd166"/></marker>
  </defs>
  <rect width="720" height="260" fill="#010403" rx="10"/>
  <rect x="8" y="95" width="112" height="50" fill="rgba(57,255,122,.12)" rx="6" stroke="rgba(57,255,122,.45)" stroke-width="1.5"/>
  <text x="64" y="112" text-anchor="middle" font-family="Courier New" font-size="10" font-weight="700" fill="#39ff7a">CLIENTE</text>
  <text x="64" y="125" text-anchor="middle" font-family="Courier New" font-size="9" fill="#8ec9a4">/etc/hosts e</text>
  <text x="64" y="137" text-anchor="middle" font-family="Courier New" font-size="9" fill="#8ec9a4">stub 127.0.0.53</text>
  <rect x="226" y="95" width="134" height="50" fill="rgba(100,210,255,.12)" rx="6" stroke="rgba(100,210,255,.45)" stroke-width="1.5"/>
  <text x="293" y="112" text-anchor="middle" font-family="Courier New" font-size="10" font-weight="700" fill="#64d2ff">RESOLVER</text>
  <text x="293" y="125" text-anchor="middle" font-family="Courier New" font-size="9" fill="#8ec9a4">recursivo, com cache</text>
  <text x="293" y="137" text-anchor="middle" font-family="Courier New" font-size="9" fill="#8ec9a4">8.8.8.8</text>
  <rect x="562" y="15" width="150" height="50" fill="rgba(255,209,102,.12)" rx="6" stroke="rgba(255,209,102,.45)" stroke-width="1.5"/>
  <text x="637" y="32" text-anchor="middle" font-family="Courier New" font-size="10" font-weight="700" fill="#ffd166">RAIZ (.)</text>
  <text x="637" y="45" text-anchor="middle" font-family="Courier New" font-size="9" fill="#8ec9a4">indica quem</text>
  <text x="637" y="57" text-anchor="middle" font-family="Courier New" font-size="9" fill="#8ec9a4">responde por .br</text>
  <rect x="562" y="95" width="150" height="50" fill="rgba(255,209,102,.12)" rx="6" stroke="rgba(255,209,102,.45)" stroke-width="1.5"/>
  <text x="637" y="112" text-anchor="middle" font-family="Courier New" font-size="10" font-weight="700" fill="#ffd166">TLD (.br)</text>
  <text x="637" y="125" text-anchor="middle" font-family="Courier New" font-size="9" fill="#8ec9a4">indica quem responde</text>
  <text x="637" y="137" text-anchor="middle" font-family="Courier New" font-size="9" fill="#8ec9a4">por unb.br</text>
  <rect x="562" y="175" width="150" height="50" fill="rgba(199,146,234,.12)" rx="6" stroke="rgba(199,146,234,.45)" stroke-width="1.5"/>
  <text x="637" y="192" text-anchor="middle" font-family="Courier New" font-size="10" font-weight="700" fill="#c792ea">AUTORITATIVO</text>
  <text x="637" y="205" text-anchor="middle" font-family="Courier New" font-size="9" fill="#8ec9a4">tem o registro</text>
  <text x="637" y="217" text-anchor="middle" font-family="Courier New" font-size="9" fill="#8ec9a4">A ou AAAA</text>
  <line x1="122" y1="112" x2="224" y2="112" stroke="#39ff7a" stroke-width="1.5" marker-end="url(#da)"/>
  <text x="173" y="105" text-anchor="middle" font-family="Courier New" font-size="9" fill="#39ff7a">1. consulta</text>
  <line x1="224" y1="130" x2="122" y2="130" stroke="#ffd166" stroke-width="1.2" stroke-dasharray="4,2" marker-end="url(#dr)"/>
  <text x="173" y="145" text-anchor="middle" font-family="Courier New" font-size="9" fill="#ffd166">8. resposta</text>
  <line x1="310" y1="93" x2="560" y2="26" stroke="#39ff7a" stroke-width="1.5" marker-end="url(#da)"/>
  <line x1="560" y1="54" x2="345" y2="93" stroke="#ffd166" stroke-width="1.2" stroke-dasharray="4,2" marker-end="url(#dr)"/>
  <line x1="362" y1="112" x2="560" y2="112" stroke="#39ff7a" stroke-width="1.5" marker-end="url(#da)"/>
  <line x1="560" y1="130" x2="362" y2="130" stroke="#ffd166" stroke-width="1.2" stroke-dasharray="4,2" marker-end="url(#dr)"/>
  <line x1="345" y1="147" x2="560" y2="188" stroke="#39ff7a" stroke-width="1.5" marker-end="url(#da)"/>
  <line x1="560" y1="214" x2="310" y2="147" stroke="#ffd166" stroke-width="1.2" stroke-dasharray="4,2" marker-end="url(#dr)"/>
  <text x="395" y="57" text-anchor="middle" font-family="Courier New" font-size="9" fill="#39ff7a">2. pergunta</text>
  <text x="505" y="86" text-anchor="middle" font-family="Courier New" font-size="9" fill="#ffd166">3. indicação</text>
  <text x="461" y="107" text-anchor="middle" font-family="Courier New" font-size="9" fill="#39ff7a">4. pergunta</text>
  <text x="461" y="142" text-anchor="middle" font-family="Courier New" font-size="9" fill="#ffd166">5. indicação</text>
  <text x="505" y="163" text-anchor="middle" font-family="Courier New" font-size="9" fill="#39ff7a">6. pergunta</text>
  <text x="395" y="189" text-anchor="middle" font-family="Courier New" font-size="9" fill="#ffd166">7. resposta</text>
  <text x="360" y="245" text-anchor="middle" font-family="Courier New" font-size="9" fill="#8ec9a4">A cada passo é o resolver que pergunta. Veja os saltos com: dig +trace www.unb.br</text>
</svg>
<figcaption>Fig. 5 - Fluxo de resolução DNS recursiva. O cliente nunca consulta os servidores autoritativos diretamente - o resolver recursivo pergunta a cada um deles, guarda a resposta em cache e a entrega.</figcaption>
</div>

<h4>Tipos de registros DNS</h4>
<table class="table">
<thead><tr><th>Tipo</th><th>Função</th><th>Exemplo</th></tr></thead>
<tbody>
<tr><td><code>A</code></td><td>Nome → IPv4</td><td><code>www.unb.br → 164.41.102.69</code></td></tr>
<tr><td><code>AAAA</code></td><td>Nome → IPv6</td><td><code>www.unb.br → 2001:db8::1</code></td></tr>
<tr><td><code>CNAME</code></td><td>Alias → nome canônico</td><td><code>loja.exemplo.br → exemplo.github.io</code></td></tr>
<tr><td><code>MX</code></td><td>Servidor de e-mail do domínio</td><td><code>unb.br → unb-br.mail.protection.outlook.com (prioridade 0)</code></td></tr>
<tr><td><code>PTR</code></td><td>IP → nome (DNS reverso)</td><td><code>69.102.41.164.in-addr.arpa → www.unb.br</code></td></tr>
<tr><td><code>NS</code></td><td>Servidores autoritativos do domínio</td><td><code>unb.br → dns1.unb.br, dns2.unb.br</code></td></tr>
<tr><td><code>TXT</code></td><td>Texto livre (SPF, DKIM, verificação)</td><td><code>unb.br → "v=spf1 include:..."</code></td></tr>
<tr><td><code>SOA</code></td><td>Informações de autoridade da zona</td><td>Serial, refresh, retry, expire, TTL mínimo</td></tr>
</tbody>
</table>

<h4>Comandos explicados</h4>
<pre class="cmd"><code><span class="tok-prompt">$</span> <span class="tok-cmd">cat</span> <span class="tok-path">/etc/resolv.conf</span>                <span class="tok-comment"># Resolvers configurados</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">cat</span> <span class="tok-path">/etc/nsswitch.conf</span> <span class="tok-op">|</span> <span class="tok-cmd">grep</span> hosts  <span class="tok-comment"># Ordem de resolução de nomes</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">dig</span> www.unb.br                       <span class="tok-comment"># Consulta DNS detalhada com TTL</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">dig</span> <span class="tok-opt">-t</span> MX unb.br                     <span class="tok-comment"># Servidores de e-mail do domínio</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">dig</span> <span class="tok-opt">+trace</span> www.unb.br               <span class="tok-comment"># Rastreia cada passo da resolução recursiva</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">dig</span> <span class="tok-opt">+short</span> www.unb.br @8.8.8.8      <span class="tok-comment"># Consulta no resolver do Google, saída curta</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">dig</span> <span class="tok-opt">-x</span> 164.41.102.69                    <span class="tok-comment"># DNS reverso: IP -> nome</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">ping</span> <span class="tok-opt">-c</span> 4 8.8.8.8 <span class="tok-op">&amp;&amp;</span> <span class="tok-cmd">ping</span> <span class="tok-opt">-c</span> 4 www.unb.br <span class="tok-comment"># Testa IP e DNS separados</span></code></pre>
<div class="activity"><h4>Atividade prática exigida</h4><ol>
<li>Use <code>dig +trace</code> em um domínio e identifique cada nível hierárquico consultado.</li>
<li>Consulte registros A, MX, NS e TXT de um domínio acadêmico e explique cada resultado.</li>
<li>Aponte um nome para um IP errado em <code>/etc/hosts</code> e compare o <code>ping</code>, que usa o arquivo, com o <code>dig</code>, que o ignora.</li>
<li>Explique como o TTL impacta a propagação de mudanças de DNS em produção.</li>
</ol><p><strong>Entrega:</strong> relatório Markdown com comando, saída, interpretação e conclusão.</p></div>
</article>

<!-- M3-A4 -->
<article class="lesson" id="m3-a4">
<div class="lesson-head"><span class="lesson-code">M3-A4</span><h3>Aula 3.4 - Rotas, troubleshooting e captura de pacotes</h3></div>
<p class="objective"><strong>Objetivo:</strong> Aplicar método sistemático de diagnóstico: interface → IP → rota → DNS → porta → aplicação, com evidências reprodutíveis.</p>
<div class="theory"><h4>Teoria essencial</h4><ul>
<li><strong>Tabela de roteamento:</strong> lista de regras que o kernel consulta para decidir por qual interface e gateway enviar cada pacote. Rota mais específica tem prioridade (longest prefix match).</li>
<li><strong>Gateway padrão:</strong> rota <code>0.0.0.0/0</code> usada quando nenhuma rota mais específica existe. Sem gateway padrão, o host só alcança redes locais diretamente conectadas.</li>
<li><strong>tcpdump:</strong> captura pacotes em qualquer interface, em tempo real ou para arquivo pcap (análise em Wireshark). Exige privilégios de root. Use filtros BPF para focar no tráfego relevante.</li>
<li><strong>Método de diagnóstico em camadas:</strong> nunca pule etapas. Um problema de aplicação pode ter causa em camadas inferiores; diagnosticar a camada errada desperdiça tempo.</li>
</ul></div>

<h4>Método sistemático de troubleshooting de rede</h4>
<div class="diagram">
Passo 1 - Interface física (L1)
  ip link show → estado UP? LOWER_UP? MTU correto?

Passo 2 - Endereçamento IP (L2/L3)
  ip addr show → IP atribuído? Máscara correta? Conflito?

Passo 3 - Roteamento (L3)
  ip route show → gateway padrão existe?
  ip route get DEST → qual rota seria usada para o destino?

Passo 4 - Conectividade IP básica (L3)
  ping -c4 GATEWAY → alcança o gateway local?
  ping -c4 8.8.8.8   → alcança a internet por IP?

Passo 5 - Resolução de nomes (L7 auxiliar)
  dig www.destino.com → DNS responde? TTL razoável?
  ping -c4 www.destino.com → o nome resolve?

Passo 6 - Porta e serviço (L4)
  nc -zv HOST PORTA → a porta está alcançável?
  curl -I https://HOST → a aplicação responde?

Passo 7 - Evidência (captura)
  tcpdump -i enp0s8 host DEST → o tráfego está saindo?
  tcpdump -i enp0s8 port 443  → há resposta?</div>

<h4>Filtros BPF para tcpdump</h4>
<pre class="cmd"><code><span class="tok-prompt">#</span> <span class="tok-comment">Captura básica</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">sudo</span> <span class="tok-cmd">tcpdump</span> <span class="tok-opt">-i</span> enp0s8 <span class="tok-opt">-c</span> 20           <span class="tok-comment"># 20 pacotes na interface enp0s8</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">sudo</span> <span class="tok-cmd">tcpdump</span> <span class="tok-opt">-i</span> any <span class="tok-opt">-nn</span> port 53      <span class="tok-comment"># DNS em todas as interfaces, sem resolução</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">sudo</span> <span class="tok-cmd">tcpdump</span> <span class="tok-opt">-i</span> enp0s8 host 8.8.8.8    <span class="tok-comment"># Tráfego para/de IP específico</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">sudo</span> <span class="tok-cmd">tcpdump</span> <span class="tok-opt">-i</span> enp0s8 tcp and port 443 <span class="tok-comment"># Apenas HTTPS TCP</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">sudo</span> <span class="tok-cmd">tcpdump</span> <span class="tok-opt">-i</span> enp0s8 <span class="tok-opt">-w</span> captura.pcap <span class="tok-comment"># Salva pcap para Wireshark</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">ip</span> route show                         <span class="tok-comment"># Tabela de roteamento completa</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">ip</span> route get 8.8.8.8                  <span class="tok-comment"># Interface e gateway escolhidos para destino</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">traceroute</span> <span class="tok-opt">-n</span> www.unb.br              <span class="tok-comment"># Caminho sem resolver nomes (-n mais rápido)</span></code></pre>
<div class="callout callout-danger">
<strong>Ética e legalidade em captura de tráfego</strong>
tcpdump captura TODO o tráfego da interface, incluindo dados de outros usuários na rede. Use apenas em redes e dispositivos sob sua administração autorizada. Em redes corporativas, políticas de segurança e legislação (LGPD, Marco Civil) regulam captura de tráfego. Documente sempre a autorização recebida.
</div>
<div class="activity"><h4>Atividade prática exigida</h4><ol>
<li>Execute o diagnóstico completo em 7 passos para um destino web e documente cada resultado.</li>
<li>Capture pacotes DNS com tcpdump e explique o que cada campo do pacote significa.</li>
<li>Salve uma captura em pcap e abra no Wireshark para analisar o handshake TCP.</li>
<li>Simule um problema (desative o gateway) e aplique o método para identificar a causa.</li>
</ol><p><strong>Entrega:</strong> relatório Markdown com evidência de cada passo do diagnóstico.</p></div>
</article>

<!-- avaliação m3 -->
</section>

<section class="module module-block" id="m4">
<div class="module-title"><span class="num">Módulo 4</span><h2>Segurança Linux</h2></div>
<p class="lead">Hardening, autenticação, logs, firewall, SSH seguro, fail2ban e auditoria defensiva - base para operar servidores em ambientes adversariais.</p>
<div class="module-map">
  <a class="mini-card" href="#m4-a1"><strong>Aula 4.1 - Princípios de hardening</strong><span>Reduzir superfície de ataque com menor privilégio e configuração segura.</span></a>
  <a class="mini-card" href="#m4-a2"><strong>Aula 4.2 - Logs e investigação de autenticação</strong><span>Correlacionar eventos de login, sudo e SSH para análise defensiva.</span></a>
  <a class="mini-card" href="#m4-a3"><strong>Aula 4.3 - Firewall de host</strong><span>Netfilter, chains INPUT/OUTPUT/FORWARD e ferramentas de administração.</span></a>
  <a class="mini-card" href="#m4-a4"><strong>Aula 4.4 - SSH seguro e auditoria defensiva</strong><span>Chaves, configuração sshd, fail2ban e checklist de acesso remoto.</span></a>
</div>

<!-- M4-A1 -->
<article class="lesson" id="m4-a1">
<div class="lesson-head"><span class="lesson-code">M4-A1</span><h3>Aula 4.1 - Princípios de hardening</h3></div>
<p class="objective"><strong>Objetivo:</strong> Reduzir superfície de ataque por configuração segura, remoção do desnecessário e menor privilégio - sem comprometer funcionalidade.</p>
<div class="theory"><h4>Teoria essencial</h4><ul>
<li><strong>Superfície de ataque:</strong> conjunto de todos os pontos onde um adversário pode tentar comprometer o sistema: portas abertas, serviços em execução, contas ativas, binários SUID, pacotes instalados.</li>
<li><strong>Princípio do menor privilégio:</strong> cada conta, processo e serviço opera com o mínimo de permissões necessário. Limitação do impacto de comprometimento.</li>
<li><strong>Instalação mínima:</strong> remover pacotes, serviços e usuários desnecessários. O que não existe não pode ser explorado.</li>
<li><strong>CIS Benchmarks:</strong> guias de configuração segura do Center for Internet Security - referência para hardening de Linux, disponíveis gratuitamente em cisecurity.org.</li>
<li><strong>Defesa em profundidade:</strong> múltiplas camadas de controle; nenhuma camada é suficiente sozinha - firewall + autenticação + permissões + logs + atualizações.</li>
</ul></div>

<h4>Categorias de superfície de ataque</h4>
<table class="table">
<thead><tr><th>Categoria</th><th>Exemplo de risco</th><th>Mitigação</th></tr></thead>
<tbody>
<tr><td>Serviços de rede</td><td>Porta 23 (Telnet) aberta</td><td>Desinstalar ou desabilitar com systemctl disable</td></tr>
<tr><td>Contas de usuário</td><td>Conta padrão com senha fraca</td><td>Desabilitar contas não usadas; forçar senha forte</td></tr>
<tr><td>Permissões excessivas</td><td>Diretório /tmp com 777 sem sticky bit</td><td>chmod 1777 /tmp; revisar SUID/SGID</td></tr>
<tr><td>Pacotes desnecessários</td><td>Compiler (gcc) instalado em servidor web</td><td>apt purge build-essential em produção</td></tr>
<tr><td>Configurações padrão</td><td>PermitRootLogin yes no sshd</td><td>Revisar e endurecer arquivos em /etc</td></tr>
<tr><td>Software desatualizado</td><td>OpenSSL com CVE crítico</td><td>apt upgrade; monitorar CVEs</td></tr>
</tbody>
</table>

<h4>Comandos explicados</h4>
<pre class="cmd"><code><span class="tok-prompt">$</span> <span class="tok-cmd">ss</span> <span class="tok-opt">-tulpen</span>                             <span class="tok-comment"># Mapeia todas as portas em escuta</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">systemctl</span> <span class="tok-opt">--type=service</span> <span class="tok-opt">--state=running</span> <span class="tok-comment"># Serviços ativos</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">find</span> <span class="tok-path">/</span> <span class="tok-opt">-perm</span> <span class="tok-opt">-4000</span> <span class="tok-opt">-type</span> f 2<span class="tok-op">&gt;</span><span class="tok-path">/dev/null</span> <span class="tok-comment"># Binários SUID</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">find</span> <span class="tok-path">/</span> <span class="tok-opt">-perm</span> <span class="tok-opt">-2000</span> <span class="tok-opt">-type</span> f 2<span class="tok-op">&gt;</span><span class="tok-path">/dev/null</span> <span class="tok-comment"># Binários SGID</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">awk</span> <span class="tok-opt">-F:</span> '($3==0){print}' <span class="tok-path">/etc/passwd</span>  <span class="tok-comment"># Contas com UID 0 (root) - deve ser só root</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">grep</span> <span class="tok-opt">-Ev</span> "nologin|false" <span class="tok-path">/etc/passwd</span>   <span class="tok-comment"># Contas com shell interativo</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">dpkg</span> <span class="tok-opt">-l</span> <span class="tok-op">|</span> <span class="tok-cmd">grep</span> <span class="tok-opt">-E</span> "telnet|ftp|rsh"    <span class="tok-comment"># Protocolos legados inseguros</span></code></pre>
<div class="callout callout-tip">
<strong>Dica - hardening pós-instalação</strong>
Execute os seguintes passos em qualquer servidor novo: (1) <code>apt update &amp;&amp; apt upgrade</code>, (2) revisar <code>ss -tulpen</code> e desabilitar o desnecessário, (3) verificar contas em <code>/etc/passwd</code>, (4) checar binários SUID, (5) configurar firewall básico, (6) desabilitar autenticação de root via SSH.
</div>
<div class="activity"><h4>Atividade prática exigida</h4><ol>
<li>Audite a VM de laboratório contra as 6 categorias de superfície de ataque da tabela.</li>
<li>Proponha e aplique pelo menos 3 medidas de redução de risco documentadas.</li>
<li>Verifique se existe alguma conta com UID 0 além de root e explique o risco.</li>
<li>Pesquise o CIS Benchmark para Ubuntu e identifique 5 recomendações aplicáveis ao laboratório.</li>
</ol><p><strong>Entrega:</strong> relatório Markdown com evidência antes e depois de cada medida.</p></div>
</article>

<!-- M4-A2 -->
<article class="lesson" id="m4-a2">
<div class="lesson-head"><span class="lesson-code">M4-A2</span><h3>Aula 4.2 - Logs e investigação de autenticação</h3></div>
<p class="objective"><strong>Objetivo:</strong> Correlacionar eventos de login, sudo e SSH para reconstruir hipóteses defensivas e identificar padrões de ataque.</p>
<div class="theory"><h4>Teoria essencial</h4><ul>
<li><strong>Logs como evidência:</strong> logs são a memória do sistema. Preservá-los íntegros é requisito legal (LGPD, frameworks de segurança) e técnico.</li>
<li><strong>journald vs syslog:</strong> em sistemas com systemd, journald centraliza logs estruturados de kernel, serviços e usuários. Pode coexistir com rsyslog para encaminhamento a servidores de log centralizados.</li>
<li><strong>Investigação por linha do tempo:</strong> correlacione: quando (timestamp), quem (usuário), de onde (IP de origem), o quê (ação) e resultado (sucesso/falha).</li>
<li><strong>Padrão de ataque de força bruta:</strong> dezenas/centenas de falhas de autenticação do mesmo IP em curto intervalo. Isolado vs padrão é a diferença entre erro de digitação e ataque em andamento.</li>
</ul></div>

<h4>Fontes de log de autenticação</h4>
<table class="table">
<thead><tr><th>Fonte</th><th>Conteúdo</th><th>Comando</th></tr></thead>
<tbody>
<tr><td><code>journalctl -u ssh</code></td><td>Eventos do serviço SSH via systemd</td><td><code>journalctl -u ssh --since today</code></td></tr>
<tr><td><code>/var/log/auth.log</code></td><td>Autenticações, sudo, SSH (Debian/Ubuntu)</td><td><code>grep -E "Failed|Accepted" /var/log/auth.log</code></td></tr>
<tr><td><code>/var/log/secure</code></td><td>Equivalente em RHEL/CentOS</td><td><code>grep -E "Failed|Accepted" /var/log/secure</code></td></tr>
<tr><td><code>last</code> / <code>lastb</code></td><td>Logins bem-sucedidos / falhos (binário wtmp/btmp)</td><td><code>last -20</code> / <code>sudo lastb -20</code></td></tr>
<tr><td><code>lastlog</code></td><td>Último login por usuário</td><td><code>lastlog | grep -v "Never"</code></td></tr>
</tbody>
</table>

<h4>Comandos explicados</h4>
<pre class="cmd"><code><span class="tok-prompt">$</span> <span class="tok-cmd">journalctl</span> <span class="tok-opt">--since</span> today <span class="tok-opt">--no-pager</span> <span class="tok-op">|</span> <span class="tok-cmd">head</span> <span class="tok-comment"># Eventos do dia</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">journalctl</span> _COMM=sudo <span class="tok-opt">--since</span> today          <span class="tok-comment"># Uso de sudo hoje</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">journalctl</span> <span class="tok-opt">-u</span> ssh <span class="tok-opt">-p</span> warning <span class="tok-opt">--since</span> "1 hour ago" <span class="tok-comment"># Avisos SSH na última hora</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">sudo</span> <span class="tok-cmd">grep</span> "Failed password" <span class="tok-path">/var/log/auth.log</span> <span class="tok-op">|</span> <span class="tok-cmd">grep</span> <span class="tok-opt">-oP</span> 'from \\K\\S+' <span class="tok-op">|</span> <span class="tok-cmd">sort</span> <span class="tok-op">|</span> <span class="tok-cmd">uniq</span> <span class="tok-opt">-c</span> <span class="tok-op">|</span> <span class="tok-cmd">sort</span> <span class="tok-opt">-rn</span> <span class="tok-op">|</span> <span class="tok-cmd">head</span> <span class="tok-comment"># Top IPs de falha</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">last</span> <span class="tok-opt">-20</span>                                      <span class="tok-comment"># 20 últimos logins</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">sudo</span> <span class="tok-cmd">lastb</span> <span class="tok-opt">-20</span>                               <span class="tok-comment"># 20 últimas tentativas de login com falha</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">lastlog</span> <span class="tok-op">|</span> <span class="tok-cmd">grep</span> <span class="tok-opt">-v</span> "Never logged"              <span class="tok-comment"># Usuários que já fizeram login</span></code></pre>
<pre class="output"><code>Linha do tempo de ataque de força bruta (exemplo):
Jan 15 03:21:44 sshd[4521]: Failed password for root from 185.234.x.x port 48201
Jan 15 03:21:46 sshd[4522]: Failed password for root from 185.234.x.x port 48234
Jan 15 03:21:48 sshd[4523]: Failed password for admin from 185.234.x.x port 48267
... (centenas de linhas em minutos = ataque de força bruta confirmado)

Top IPs com falha:
    847 185.234.x.x   ← ataque em andamento
      3 from=10.0.0.5       ← provável erro de digitação local</code></pre>
<div class="activity"><h4>Atividade prática exigida</h4><ol>
<li>Construa linha do tempo de autenticação do dia: quem, quando, de onde, resultado.</li>
<li>Crie um script shell que extrai top-10 IPs com falha de autenticação nas últimas 24h.</li>
<li>Diferencie uma falha isolada de um padrão de força bruta usando critérios objetivos (volume, intervalo, variação de usuário).</li>
<li>Explique como centralizar logs de múltiplos servidores Linux em um servidor syslog central.</li>
</ol><p><strong>Entrega:</strong> relatório Markdown com evidências e análise defensiva.</p></div>
</article>

<!-- M4-A3 -->
<article class="lesson" id="m4-a3">
<div class="lesson-head"><span class="lesson-code">M4-A3</span><h3>Aula 4.3 - Firewall de host</h3></div>
<p class="objective"><strong>Objetivo:</strong> Compreender as chains Netfilter INPUT/OUTPUT/FORWARD antes de criar qualquer regra, e aplicar configuração mínima e segura.</p>
<div class="theory"><h4>Teoria essencial</h4><ul>
<li><strong>Netfilter:</strong> framework no kernel Linux que intercepta pacotes em pontos específicos da pilha de rede. <code>iptables</code>, <code>nftables</code> e <code>ufw</code> são interfaces de configuração do Netfilter.</li>
<li><strong>Chains principais:</strong> PREROUTING (antes do roteamento), INPUT (para processos locais), FORWARD (roteado entre interfaces), OUTPUT (gerado localmente), POSTROUTING (após roteamento).</li>
<li><strong>Stateful filtering:</strong> rastrear estado de conexão (NEW, ESTABLISHED, RELATED, INVALID) permite aceitar respostas a conexões iniciadas localmente sem abrir portas adicionais.</li>
<li><strong>Política padrão:</strong> ACCEPT é permissivo (libera tudo que não tem regra); DROP é restritivo (bloqueia tudo que não tem regra - recomendado para INPUT).</li>
</ul></div>

<h4>Diagrama: Chains Netfilter e fluxo de pacotes</h4>
<div class="svg-wrap">
<svg role="img" aria-label="Fig. 6: Chains Netfilter" viewBox="0 0 720 280" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:720px;display:block;margin:0 auto;">
  <defs>
    <marker id="fa" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto"><polygon points="0 0,7 2.5,0 5" fill="#39ff7a"/></marker>
    <marker id="fb" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto"><polygon points="0 0,7 2.5,0 5" fill="#64d2ff"/></marker>
    <marker id="fc" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto"><polygon points="0 0,7 2.5,0 5" fill="#ffd166"/></marker>
  </defs>
  <rect width="720" height="280" fill="#010403" rx="10"/>
  <!-- Internet left -->
  <rect x="8"  y="105" width="68" height="40" fill="rgba(90,143,110,.18)" rx="6" stroke="rgba(90,143,110,.5)" stroke-width="1.5"/>
  <text x="42" y="121" text-anchor="middle" font-family="Courier New" font-size="8" font-weight="700" fill="#5a8f6e">REDE</text>
  <text x="42" y="135" text-anchor="middle" font-family="Courier New" font-size="7" fill="#5a8f6e">entrada</text>
  <!-- PREROUTING -->
  <rect x="88"  y="105" width="96" height="40" fill="rgba(199,146,234,.1)" rx="6" stroke="rgba(199,146,234,.4)" stroke-width="1"/>
  <text x="136" y="121" text-anchor="middle" font-family="Courier New" font-size="8" font-weight="700" fill="#c792ea">PREROUTING</text>
  <text x="136" y="134" text-anchor="middle" font-family="Courier New" font-size="7" fill="#8ec9a4">DNAT/redir</text>
  <!-- Routing decision -->
  <rect x="196" y="105" width="80" height="40" fill="rgba(255,209,102,.1)" rx="6" stroke="rgba(255,209,102,.4)" stroke-width="1.5"/>
  <text x="236" y="118" text-anchor="middle" font-family="Courier New" font-size="8" font-weight="700" fill="#ffd166">ROTEAMENTO</text>
  <text x="236" y="131" text-anchor="middle" font-family="Courier New" font-size="7" fill="#8ec9a4">local/fwd?</text>
  <!-- INPUT -->
  <rect x="290" y="60"  width="90" height="40" fill="rgba(57,255,122,.15)" rx="6" stroke="rgba(57,255,122,.5)" stroke-width="2"/>
  <text x="335" y="77"  text-anchor="middle" font-family="Courier New" font-size="9" font-weight="900" fill="#39ff7a">INPUT</text>
  <text x="335" y="91"  text-anchor="middle" font-family="Courier New" font-size="7" fill="#8ec9a4">proc. locais</text>
  <!-- Local process -->
  <rect x="395" y="60"  width="90" height="40" fill="rgba(57,255,122,.08)" rx="6" stroke="rgba(57,255,122,.3)" stroke-width="1"/>
  <text x="440" y="77"  text-anchor="middle" font-family="Courier New" font-size="8" font-weight="700" fill="#39ff7a">PROCESSO</text>
  <text x="440" y="91"  text-anchor="middle" font-family="Courier New" font-size="7" fill="#8ec9a4">sshd, nginx...</text>
  <!-- OUTPUT -->
  <rect x="495" y="60"  width="90" height="40" fill="rgba(100,210,255,.12)" rx="6" stroke="rgba(100,210,255,.4)" stroke-width="1.5"/>
  <text x="540" y="77"  text-anchor="middle" font-family="Courier New" font-size="9" font-weight="900" fill="#64d2ff">OUTPUT</text>
  <text x="540" y="91"  text-anchor="middle" font-family="Courier New" font-size="7" fill="#8ec9a4">gen. local</text>
  <!-- FORWARD -->
  <rect x="290" y="160" width="90" height="40" fill="rgba(255,209,102,.12)" rx="6" stroke="rgba(255,209,102,.4)" stroke-width="1.5"/>
  <text x="335" y="177" text-anchor="middle" font-family="Courier New" font-size="9" font-weight="900" fill="#ffd166">FORWARD</text>
  <text x="335" y="191" text-anchor="middle" font-family="Courier New" font-size="7" fill="#8ec9a4">roteado/NAT</text>
  <!-- POSTROUTING -->
  <rect x="600" y="105" width="96" height="40" fill="rgba(199,146,234,.1)" rx="6" stroke="rgba(199,146,234,.4)" stroke-width="1"/>
  <text x="648" y="121" text-anchor="middle" font-family="Courier New" font-size="8" font-weight="700" fill="#c792ea">POSTROUTING</text>
  <text x="648" y="134" text-anchor="middle" font-family="Courier New" font-size="7" fill="#8ec9a4">SNAT/masq</text>
  <!-- Internet right -->
  <rect x="706" y="105" width="8"  height="40" fill="rgba(90,143,110,.18)" rx="2" stroke="rgba(90,143,110,.4)" stroke-width="1"/>
  <!-- Arrows -->
  <line x1="76"  y1="125" x2="86"  y2="125" stroke="#39ff7a" stroke-width="1.5" marker-end="url(#fa)"/>
  <line x1="184" y1="125" x2="194" y2="125" stroke="#39ff7a" stroke-width="1.5" marker-end="url(#fa)"/>
  <!-- To INPUT -->
  <line x1="236" y1="105" x2="236" y2="85" stroke="#39ff7a" stroke-width="1" stroke-dasharray="3,2"/>
  <line x1="236" y1="85"  x2="288" y2="82"  stroke="#39ff7a" stroke-width="1" marker-end="url(#fa)"/>
  <!-- INPUT to process -->
  <line x1="380" y1="80"  x2="393" y2="80"  stroke="#39ff7a" stroke-width="1.5" marker-end="url(#fa)"/>
  <!-- Process to OUTPUT -->
  <line x1="485" y1="80"  x2="493" y2="80"  stroke="#64d2ff" stroke-width="1.5" marker-end="url(#fb)"/>
  <!-- OUTPUT to POSTROUTING -->
  <line x1="585" y1="80"  x2="620" y2="110" stroke="#64d2ff" stroke-width="1" marker-end="url(#fb)"/>
  <!-- To FORWARD -->
  <line x1="236" y1="145" x2="236" y2="178" stroke="#ffd166" stroke-width="1" stroke-dasharray="3,2"/>
  <line x1="236" y1="178" x2="288" y2="178" stroke="#ffd166" stroke-width="1" marker-end="url(#fc)"/>
  <!-- FORWARD to POSTROUTING -->
  <line x1="380" y1="178" x2="630" y2="140" stroke="#ffd166" stroke-width="1" marker-end="url(#fc)"/>
  <!-- POSTROUTING out -->
  <line x1="696" y1="125" x2="704" y2="125" stroke="#39ff7a" stroke-width="1.5" marker-end="url(#fa)"/>
  <!-- Labels -->
  <text x="360" y="240" text-anchor="middle" font-family="Courier New" font-size="8" font-weight="700" fill="#39ff7a">Fluxo local (SSH, HTTP...)</text>
  <line x1="250" y1="245" x2="360" y2="245" stroke="#39ff7a" stroke-width="1" stroke-dasharray="3,2"/>
  <text x="360" y="260" text-anchor="middle" font-family="Courier New" font-size="8" font-weight="700" fill="#ffd166">Fluxo roteado (firewall/gateway)</text>
  <line x1="250" y1="265" x2="360" y2="265" stroke="#ffd166" stroke-width="1" stroke-dasharray="3,2"/>
</svg>
<figcaption>Fig. 6 - Chains Netfilter. Tráfego destinado ao próprio host passa por INPUT. Tráfego roteado entre interfaces passa por FORWARD. Tráfego gerado pelo próprio host passa por OUTPUT; o roteado não.</figcaption>
</div>

<h4>Comandos explicados</h4>
<pre class="cmd"><code><span class="tok-prompt">$</span> <span class="tok-cmd">sudo</span> <span class="tok-cmd">nft</span> list ruleset                   <span class="tok-comment"># Regras nftables (moderno)</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">sudo</span> <span class="tok-cmd">iptables</span> <span class="tok-opt">-L</span> <span class="tok-opt">-n</span> <span class="tok-opt">-v</span> <span class="tok-opt">--line-numbers</span>  <span class="tok-comment"># Regras iptables com contadores</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">sudo</span> <span class="tok-cmd">ufw</span> status verbose                 <span class="tok-comment"># Estado do UFW (Ubuntu)</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">sudo</span> <span class="tok-cmd">ufw</span> allow 22/tcp                    <span class="tok-comment"># Libera SSH antes de ativar o firewall</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">sudo</span> <span class="tok-cmd">ufw</span> enable                          <span class="tok-comment"># Ativa UFW (política padrão: deny incoming)</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">sudo</span> <span class="tok-cmd">ufw</span> limit 22/tcp                    <span class="tok-comment"># Libera SSH com rate-limiting (anti brute-force)</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">sudo</span> <span class="tok-cmd">ufw</span> allow from 192.168.100.0/24     <span class="tok-comment"># Libera sub-rede interna</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">sudo</span> <span class="tok-cmd">ufw</span> deny 23/tcp                     <span class="tok-comment"># Bloqueia Telnet explicitamente</span></code></pre>
<div class="callout callout-warn">
<strong>Atenção - ordem das regras e política padrão</strong>
Em iptables/nftables, regras são avaliadas em ordem. A primeira que corresponde é aplicada. Com política padrão DROP no INPUT, você precisa explicitamente liberar o SSH <em>antes</em> de ativar o firewall - caso contrário perde acesso remoto. Sempre teste em console local antes de mudar política padrão de INPUT.
</div>
<div class="activity"><h4>Atividade prática exigida</h4><ol>
<li>Verifique qual ferramenta de firewall existe na VM (ufw, iptables, nftables, firewalld).</li>
<li>Configure política mínima: liberar SSH (porta 22), bloquear todo o resto no INPUT.</li>
<li>Desenhe o fluxo de um pacote SSH entrante pelas chains Netfilter da Fig. 6.</li>
<li>Explique a diferença entre DROP e REJECT (impacto em diagnóstico) e por que o REJECT entra como última regra: a política da chain só aceita ACCEPT ou DROP.</li>
</ol><p><strong>Entrega:</strong> relatório Markdown com regras aplicadas, testes e evidências.</p></div>
</article>

<!-- M4-A4 -->
<article class="lesson" id="m4-a4">
<div class="lesson-head"><span class="lesson-code">M4-A4</span><h3>Aula 4.4 - SSH seguro e auditoria defensiva</h3></div>
<p class="objective"><strong>Objetivo:</strong> Aplicar boas práticas de acesso remoto: chaves criptográficas, configuração sshd, fail2ban e checklist de auditoria.</p>
<div class="theory"><h4>Teoria essencial</h4><ul>
<li><strong>SSH (Secure Shell, RFC 4251):</strong> protocolo criptográfico para acesso remoto seguro. Usa criptografia assimétrica para troca de chaves e autenticação, e simétrica para o canal de dados.</li>
<li><strong>Autenticação por chave pública:</strong> cliente tem par privada/pública. A pública fica no servidor em <code>~/.ssh/authorized_keys</code>. O servidor desafia o cliente a provar posse da privada sem transmiti-la.</li>
<li><strong>Tipos de chave:</strong> Ed25519 (recomendado - menor, rápido, seguro), ECDSA P-256 (bom), RSA de 3072 ou 4096 bits (compatível com sistemas antigos), RSA 2048 (ainda aceito, mas evite em chaves novas), RSA 1024 (inseguro).</li>
<li><strong>fail2ban:</strong> daemon que monitora logs, detecta padrões de ataque (ex: &gt;5 falhas em 10 min de mesmo IP) e injeta regras de bloqueio no firewall automaticamente.</li>
</ul></div>

<h4>Diagrama: Fluxo de autenticação SSH com chave pública</h4>
<div class="svg-wrap">
<svg role="img" aria-label="Fig. 7: Fluxo de autenticação SSH com chave pública" viewBox="0 0 680 340" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:680px;display:block;margin:0 auto;">
  <defs>
    <marker id="sa" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto"><polygon points="0 0,6 2.5,0 5" fill="#39ff7a"/></marker>
    <marker id="sb" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto"><polygon points="0 0,6 2.5,0 5" fill="#64d2ff"/></marker>
  </defs>
  <rect width="680" height="340" fill="#010403" rx="10"/>
  <!-- Columns -->
  <rect x="30"  y="20" width="120" height="300" fill="rgba(57,255,122,.04)"  rx="6" stroke="rgba(57,255,122,.25)"  stroke-width="1"/>
  <rect x="530" y="20" width="120" height="300" fill="rgba(100,210,255,.04)" rx="6" stroke="rgba(100,210,255,.25)" stroke-width="1"/>
  <text x="90"  y="40" text-anchor="middle" font-family="Courier New" font-size="9" font-weight="900" fill="#39ff7a">CLIENTE</text>
  <text x="590" y="40" text-anchor="middle" font-family="Courier New" font-size="9" font-weight="900" fill="#64d2ff">SERVIDOR</text>
  <text x="90"  y="54" text-anchor="middle" font-family="Courier New" font-size="7" fill="#5a8f6e">chave privada</text>
  <text x="590" y="54" text-anchor="middle" font-family="Courier New" font-size="7" fill="#5a8f6e">authorized_keys</text>
  <!-- Steps -->
  <!-- 1 TCP -->
  <line x1="150" y1="80" x2="528" y2="80" stroke="#39ff7a" stroke-width="1.5" marker-end="url(#sa)"/>
  <text x="340" y="74" text-anchor="middle" font-family="Courier New" font-size="8" fill="#39ff7a">1. TCP SYN / SYN-ACK (porta 22)</text>
  <!-- 2 Version -->
  <line x1="528" y1="100" x2="152" y2="100" stroke="#64d2ff" stroke-width="1.5" marker-end="url(#sb)"/>
  <text x="340" y="114" text-anchor="middle" font-family="Courier New" font-size="8" fill="#64d2ff">2. SSH-2.0 (troca de versão de protocolo)</text>
  <!-- 3 KEX -->
  <line x1="150" y1="130" x2="528" y2="130" stroke="#39ff7a" stroke-width="1.5" marker-end="url(#sa)"/>
  <line x1="528" y1="148" x2="152" y2="148" stroke="#64d2ff" stroke-width="1.5" marker-end="url(#sb)"/>
  <text x="340" y="143" text-anchor="middle" font-family="Courier New" font-size="8" fill="#8ec9a4">3. Negociação de algoritmos (KEX, cifra, MAC)</text>
  <text x="340" y="162" text-anchor="middle" font-family="Courier New" font-size="8" fill="#8ec9a4">4. Diffie-Hellman → chave de sessão compartilhada</text>
  <!-- 5 Host key -->
  <line x1="528" y1="178" x2="152" y2="178" stroke="#64d2ff" stroke-width="1.5" marker-end="url(#sb)"/>
  <text x="340" y="192" text-anchor="middle" font-family="Courier New" font-size="8" fill="#ffd166">5. Host key do servidor → cliente verifica (~/.ssh/known_hosts)</text>
  <!-- 6 Auth request -->
  <line x1="150" y1="208" x2="528" y2="208" stroke="#39ff7a" stroke-width="1.5" marker-end="url(#sa)"/>
  <text x="340" y="222" text-anchor="middle" font-family="Courier New" font-size="8" fill="#39ff7a">6. Solicitação de autenticação (usuário + chave pública)</text>
  <!-- 7 Challenge -->
  <line x1="528" y1="238" x2="152" y2="238" stroke="#64d2ff" stroke-width="1.5" marker-end="url(#sb)"/>
  <text x="340" y="252" text-anchor="middle" font-family="Courier New" font-size="8" fill="#64d2ff">7. Servidor confirma que aceita a chave (PK_OK)</text>
  <!-- 8 Response -->
  <line x1="150" y1="268" x2="528" y2="268" stroke="#39ff7a" stroke-width="1.5" marker-end="url(#sa)"/>
  <text x="340" y="282" text-anchor="middle" font-family="Courier New" font-size="8" fill="#39ff7a">8. Assinatura feita com a chave privada</text>
  <!-- 9 Session -->
  <line x1="528" y1="300" x2="152" y2="300" stroke="#64d2ff" stroke-width="1.5" marker-end="url(#sb)"/>
  <text x="340" y="314" text-anchor="middle" font-family="Courier New" font-size="8" font-weight="700" fill="#c792ea">9. Assinatura válida: sessão estabelecida ✓</text>
</svg>
<figcaption>Fig. 7 - Fluxo de autenticação SSH com chave pública. A chave privada nunca sai do cliente - apenas uma prova criptográfica de posse é transmitida.</figcaption>
</div>

<h4>Diretivas críticas do sshd_config</h4>
<table class="table">
<thead><tr><th>Diretiva</th><th>Valor seguro</th><th>Motivo</th></tr></thead>
<tbody>
<tr><td><code>PermitRootLogin</code></td><td><code>no</code></td><td>Força uso de conta com nome + sudo, dificulta brute-force</td></tr>
<tr><td><code>PasswordAuthentication</code></td><td><code>no</code></td><td>Elimina ataques de senha online; exige chave pública</td></tr>
<tr><td><code>PubkeyAuthentication</code></td><td><code>yes</code></td><td>Habilita autenticação por chave pública</td></tr>
<tr><td><code>AllowUsers</code></td><td><code>aluno@192.168.100.0/24</code></td><td>Lista branca de usuários e IPs permitidos</td></tr>
<tr><td><code>MaxAuthTries</code></td><td><code>3</code></td><td>Limita tentativas por conexão</td></tr>
<tr><td><code>LoginGraceTime</code></td><td><code>30</code></td><td>Fecha conexão não autenticada em 30 segundos</td></tr>
<tr><td><code>ClientAliveInterval</code></td><td><code>300</code></td><td>Testa a cada 300 s se o cliente responde e derruba conexões mortas (não fecha sessão ociosa)</td></tr>
<tr><td><code>KbdInteractive<wbr>Authentication</code></td><td><code>no</code></td><td>Impede que a senha ainda seja pedida pelo PAM. A diretiva <code>Protocol</code> não é mais necessária: o OpenSSH atual só aceita SSH-2</td></tr>
</tbody>
</table>

<h4>Comandos explicados</h4>
<pre class="cmd"><code><span class="tok-prompt">$</span> <span class="tok-cmd">ssh-keygen</span> <span class="tok-opt">-t</span> ed25519 <span class="tok-opt">-C</span> "aluno@lab"   <span class="tok-comment"># Gera par de chaves Ed25519</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">ssh-copy-id</span> <span class="tok-opt">-i</span> ~/.ssh/id_ed25519.pub user@servidor <span class="tok-comment"># Copia chave pública para servidor</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">sudo</span> <span class="tok-cmd">sshd</span> <span class="tok-opt">-T</span> <span class="tok-op">|</span> <span class="tok-cmd">grep</span> <span class="tok-opt">-E</span> "permitrootlogin|passwordauth|pubkey" <span class="tok-comment"># Config efetiva do sshd</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">journalctl</span> <span class="tok-opt">-u</span> ssh <span class="tok-opt">--since</span> today <span class="tok-opt">-p</span> info <span class="tok-comment"># Eventos SSH de hoje</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">sudo</span> <span class="tok-cmd">fail2ban-client</span> status sshd      <span class="tok-comment"># IPs bloqueados pelo fail2ban para SSH</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">sudo</span> <span class="tok-cmd">fail2ban-client</span> set sshd unbanip 1.2.3.4 <span class="tok-comment"># Desbloqueia IP específico</span></code></pre>
<div class="activity"><h4>Atividade prática exigida</h4><ol>
<li>Gere par de chaves Ed25519, copie para o servidor e verifique login sem senha.</li>
<li>Audite o sshd com <code>sshd -T</code> e aplique pelo menos 4 diretivas da tabela acima.</li>
<li>Instale fail2ban, configure jail para SSH e simule ataque de força bruta para verificar bloqueio.</li>
<li>Crie checklist de SSH seguro com 10 itens verificáveis para uso em produção.</li>
</ol><p><strong>Entrega:</strong> relatório Markdown com configurações, evidências e checklist.</p></div>
</article>

<!-- avaliação m4 -->
</section>

<section class="reference" id="diretorios">
<div class="module-title"><span class="num">Referência</span><h2>Diretórios Linux - função e conteúdo</h2></div>
<p class="lead">Esta referência apoia as aulas 1.3, 2.4, 3.1 e 4.2. Distinga arquivos reais, pontos de montagem e sistemas de arquivos virtuais.</p>
<div class="diagram">/
├── bin    → comandos essenciais (ls, cp, cat)
├── boot   → kernel, initramfs, grub
├── dev    → dispositivos (virtual, udev)
├── etc    → configurações do sistema ★
├── home   → diretórios dos usuários
├── lib    → bibliotecas essenciais
├── media  → montagem automática (USB, CD)
├── mnt    → montagem manual
├── opt    → aplicações opcionais de terceiros
├── proc   → kernel/processos (virtual) ★
├── root   → home do root (separado de /home)
├── run    → estado volátil desde o boot
├── srv    → dados servidos (web, ftp)
├── sys    → hardware/drivers (virtual) ★
├── tmp    → temporários (limpos no boot)
├── usr    → programas, libs, documentação
└── var    → logs, cache, spool ★</div>
<table class="table">
<thead><tr><th>Diretório</th><th>Função</th><th>Conteúdo relevante para redes</th><th>Exploração</th></tr></thead>
<tbody>
<tr><td><strong>/etc</strong></td><td>Configuração do sistema</td><td>hosts, resolv.conf, network/, netplan/, ssh/, fstab, passwd, shadow</td><td><code>find /etc -maxdepth 1 -type f | head</code></td></tr>
<tr><td><strong>/proc/net</strong></td><td>Estado de rede virtual</td><td>tcp, udp, if_inet6, dev (estatísticas), arp</td><td><code>cat /proc/net/dev</code></td></tr>
<tr><td><strong>/sys/class/net</strong></td><td>Interfaces de rede sysfs</td><td>enp0s8/address (MAC), enp0s8/operstate, enp0s8/speed</td><td><code>ls /sys/class/net/enp0s8/</code></td></tr>
<tr><td><strong>/var/log</strong></td><td>Logs do sistema</td><td>auth.log, syslog, kern.log, apt/history.log</td><td><code>ls -lh /var/log | head -20</code></td></tr>
<tr><td><strong>/run</strong></td><td>Estado volátil desde boot</td><td>PID files de serviços, sockets temporários</td><td><code>ls -lah /run | head</code></td></tr>
<tr><td><strong>/boot</strong></td><td>Inicialização</td><td>vmlinuz (kernel), initrd.img, grub/</td><td><code>ls -lh /boot</code></td></tr>
<tr><td><strong>/dev</strong></td><td>Dispositivos</td><td>null, zero, random, urandom, tty*, net/tun</td><td><code>ls -lah /dev | head</code></td></tr>
</tbody>
</table>
</section>

<section class="reference" id="permissoes">
<div class="module-title"><span class="num">Referência</span><h2>Permissões de arquivos e diretórios</h2></div>
<p class="lead">Permissões são avaliadas por dono → grupo → outros. A semântica muda entre arquivo e diretório.</p>
<div class="perm"><span class="type">-</span><span class="user">r</span><span class="user">w</span><span class="user">x</span><span class="group">r</span><span class="group">-</span><span class="group">x</span><span class="other">r</span><span class="other">-</span><span class="other">-</span></div>
<div class="diagram">- rwx r-x r--
│ │   │   └── outros: r (leitura apenas)
│ │   └────── grupo: r-x (leitura + traversar)
│ └────────── dono: rwx (leitura, escrita, execução)
└──────────── tipo: - arquivo | d diretório | l link | c char dev | b block dev

Notação octal:  rwx = 7 | rw- = 6 | r-x = 5 | r-- = 4 | -wx = 3 | -w- = 2 | --x = 1 | --- = 0
Exemplo:  chmod 750 dir  →  dono=rwx(7)  grupo=r-x(5)  outros=---(0)

Bits especiais (prefixo):
  4 = SUID   chmod u+s arquivo  (executa com UID do dono)
  2 = SGID   chmod g+s dir      (novos arquivos herdam grupo)
  1 = Sticky chmod +t  /tmp     (só dono remove seus arquivos)</div>
<table class="table">
<thead><tr><th>Permissão</th><th>Em arquivo</th><th>Em diretório</th><th>Observação crítica</th></tr></thead>
<tbody>
<tr><td><strong>r</strong></td><td>Ler conteúdo</td><td>Listar nomes (ls)</td><td>Sem x no dir, listar pode não bastar</td></tr>
<tr><td><strong>w</strong></td><td>Modificar conteúdo</td><td>Criar/remover entradas</td><td>w em dir é mais crítico que w em arquivo</td></tr>
<tr><td><strong>x</strong></td><td>Executar como programa</td><td>Traversar / acessar caminho</td><td>Essencial para entrar em diretórios</td></tr>
<tr><td><strong>SUID</strong></td><td>Roda com UID do dono</td><td>Não aplicável</td><td>Auditoria de segurança obrigatória</td></tr>
<tr><td><strong>SGID</strong></td><td>Roda com GID do grupo</td><td>Herança de grupo em novos arquivos</td><td>Útil para diretórios colaborativos</td></tr>
<tr><td><strong>Sticky</strong></td><td>Sem efeito moderno</td><td>Só o dono remove seus arquivos</td><td>Padrão em /tmp (chmod 1777)</td></tr>
</tbody>
</table>
</section>

<section class="reference" id="lab">
<div class="module-title"><span class="num">Laboratório</span><h2>Ambiente de laboratório recomendado</h2></div>
<p class="lead">Para praticar todos os módulos você precisa de um ambiente Linux funcional com acesso a rede. Abaixo as opções em ordem de recomendação para Engenharia de Redes.</p>

<div class="callout callout-tip">
<strong>Recomendação: VirtualBox + Ubuntu Server 24.04 LTS</strong>
Gratuito, amplamente documentado, suporte até 2029. Permite criar múltiplas VMs para simular redes completas (cliente + servidor + roteador).
</div>

<h4>Opção 1 - VirtualBox com Ubuntu Server (recomendado)</h4>
<div class="lab-step"><div class="lab-num">1</div><div class="lab-text"><strong>Instalar VirtualBox</strong> - virtualbox.org (gratuito, Windows/macOS/Linux)</div></div>
<div class="lab-step"><div class="lab-num">2</div><div class="lab-text"><strong>Baixar ISO Ubuntu Server 24.04 LTS</strong> - ubuntu.com/download/server</div></div>
<div class="lab-step"><div class="lab-num">3</div><div class="lab-text"><strong>Criar VM</strong>: 2 vCPU, 2 GB RAM, 20 GB disco, 2 adaptadores de rede: Adaptador 1 = NAT (internet), Adaptador 2 = Rede Interna "labnet"</div></div>
<div class="lab-step"><div class="lab-num">4</div><div class="lab-text"><strong>Criar 2ª VM idêntica</strong> como cliente - simula par cliente/servidor na mesma rede interna</div></div>
<div class="lab-step"><div class="lab-num">5</div><div class="lab-text"><strong>Instalar ferramentas</strong>: <code>sudo apt install -y net-tools iproute2 tcpdump nmap curl wget vim openssh-server fail2ban ufw</code></div></div>
<div class="lab-step"><div class="lab-num">6</div><div class="lab-text"><strong>Configurar o IP fixo da rede interna</strong>Confira o nome das interfaces com <code>ip -br link</code>. No VirtualBox elas costumam aparecer como <code>enp0s3</code> (NAT) e <code>enp0s8</code> (rede interna), os nomes usados neste curso. Crie o arquivo abaixo em cada VM, com final <code>.1</code> no servidor e <code>.2</code> no cliente. Se a segunda VM for um clone, gere novos endereços MAC.</div></div>
<pre class="cmd"><code><span class="tok-prompt">$</span> <span class="tok-cmd">sudo</span> <span class="tok-cmd">nano</span> <span class="tok-path">/etc/netplan/60-labnet.yaml</span></code></pre>
<div class="terminal"><div class="bar"><b>60-labnet.yaml (servidor)</b></div><pre class="output"><code>network:
  version: 2
  ethernets:
    enp0s8:
      dhcp4: false
      addresses: [192.168.100.1/24]</code></pre></div>
<pre class="cmd"><code><span class="tok-prompt">$</span> <span class="tok-cmd">sudo</span> <span class="tok-cmd">chmod</span> 600 <span class="tok-path">/etc/netplan/60-labnet.yaml</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">sudo</span> <span class="tok-cmd">netplan</span> try                    <span class="tok-comment"># Aplica e desfaz sozinho se você não confirmar</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">ip</span> <span class="tok-opt">-br</span> addr show enp0s8            <span class="tok-comment"># Confere o endereço</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">ping</span> <span class="tok-opt">-c</span> 4 192.168.100.2          <span class="tok-comment"># No servidor, testa o cliente</span></code></pre>

<h4>Opção 2 - Docker (acesso rápido, sem isolamento de rede completo)</h4>
<pre class="cmd"><code><span class="tok-prompt">$</span> <span class="tok-cmd">docker</span> run <span class="tok-opt">-it</span> <span class="tok-opt">--name</span> lab-linux ubuntu:24.04 /bin/bash
<span class="tok-prompt">$</span> <span class="tok-cmd">docker</span> run <span class="tok-opt">-it</span> <span class="tok-opt">--cap-add</span> NET_ADMIN <span class="tok-opt">--name</span> lab-net ubuntu:24.04 /bin/bash  <span class="tok-comment"># com privilégios de rede</span></code></pre>

<h4>Opção 3 - WSL2 (Windows Subsystem for Linux)</h4>
<pre class="cmd"><code><span class="tok-prompt">PS&gt;</span> <span class="tok-cmd">wsl</span> <span class="tok-opt">--install</span> <span class="tok-opt">-d</span> Ubuntu-24.04    <span class="tok-comment"># Instala Ubuntu no WSL2</span>
<span class="tok-prompt">PS&gt;</span> <span class="tok-cmd">wsl</span> <span class="tok-opt">--set-default-version</span> 2         <span class="tok-comment"># Garante WSL2 (melhor isolamento)</span></code></pre>
<div class="callout callout-warn">
<strong>Limitação WSL2 para redes</strong>
WSL2 usa NAT e não expõe a interface de rede diretamente. Comandos como tcpdump capturando tráfego real, configuração de interfaces ou simulação de redes entre VMs requerem VirtualBox/VMware ou hardware real. WSL2 é adequado apenas para os módulos 1 e 2.
</div>

<h4>Topologia recomendada para laboratório de redes</h4>
<div class="svg-wrap">
<svg role="img" aria-label="Fig. Lab: Topologia VirtualBox recomendada" viewBox="0 0 740 400" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:740px;display:block;margin:0 auto;">
  <defs>
    <marker id="tna" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto"><polygon points="0 0,7 2.5,0 5" fill="#5a8f6e"/></marker>
    <marker id="tga" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto"><polygon points="0 0,7 2.5,0 5" fill="#39ff7a"/></marker>
  </defs>
  <rect width="740" height="400" fill="#010403" rx="10"/>

  <!-- ── INTERNET ── -->
  <ellipse cx="370" cy="32" rx="135" ry="26" fill="rgba(90,143,110,.07)" stroke="rgba(90,143,110,.35)" stroke-width="1" stroke-dasharray="5,3"/>
  <text x="370" y="27" text-anchor="middle" font-family="Courier New" font-size="11" font-weight="900" fill="#5a8f6e">INTERNET</text>
  <text x="370" y="42" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5a8f6e">8.8.8.8 · github.com · www.unb.br</text>

  <!-- NAT connector line -->
  <line x1="220" y1="58" x2="220" y2="100" stroke="#5a8f6e" stroke-width="1.5" stroke-dasharray="4,2" marker-end="url(#tna)"/>
  <text x="228" y="74" text-anchor="start" font-family="Courier New" font-size="10" fill="#5a8f6e">NAT - Adaptador 1</text>
  <text x="228" y="88" text-anchor="start" font-family="Courier New" font-size="10" fill="#5a8f6e">enp0s3 · 10.0.2.x/24</text>

  <!-- ── HOST OS container ── -->
  <rect x="10" y="100" width="720" height="285" fill="rgba(57,255,122,.015)" rx="8" stroke="rgba(57,255,122,.18)" stroke-width="1.5"/>
  <text x="22" y="118" text-anchor="start" font-family="Courier New" font-size="10" font-weight="700" fill="rgba(57,255,122,.5)">HOST OS - VirtualBox instalado (Windows / macOS / Linux)</text>

  <!-- ── LABNET internal network ── -->
  <rect x="28" y="128" width="684" height="240" fill="rgba(100,210,255,.025)" rx="7" stroke="rgba(100,210,255,.28)" stroke-width="1" stroke-dasharray="6,3"/>
  <text x="370" y="147" text-anchor="middle" font-family="Courier New" font-size="11" font-weight="900" fill="#64d2ff">REDE INTERNA: labnet - 192.168.100.0/24 - Adaptador 2 (enp0s8)</text>

  <!-- ── VM-SERVIDOR ── -->
  <rect x="48" y="160" width="278" height="188" fill="rgba(57,255,122,.06)" rx="7" stroke="rgba(57,255,122,.45)" stroke-width="1.5"/>
  <!-- Header bar -->
  <rect x="48" y="160" width="278" height="28" fill="rgba(57,255,122,.18)" rx="7"/>
  <rect x="48" y="174" width="278" height="14" fill="rgba(57,255,122,.18)"/>
  <text x="187" y="179" text-anchor="middle" font-family="Courier New" font-size="12" font-weight="900" fill="#39ff7a">VM-SERVIDOR</text>
  <text x="187" y="204" text-anchor="middle" font-family="Courier New" font-size="10" fill="#8ec9a4">Ubuntu Server 24.04 LTS</text>
  <text x="187" y="220" text-anchor="middle" font-family="Courier New" font-size="11" font-weight="700" fill="#39ff7a">192.168.100.1 / 24</text>
  <!-- Divider -->
  <line x1="62" y1="232" x2="312" y2="232" stroke="rgba(57,255,122,.2)" stroke-width="1"/>
  <text x="70"  y="248" text-anchor="start" font-family="Courier New" font-size="10" font-weight="700" fill="#ffd166">Serviços:</text>
  <text x="70"  y="264" text-anchor="start" font-family="Courier New" font-size="10" fill="#8ec9a4">sshd (22) · nginx (80/443)</text>
  <text x="70"  y="279" text-anchor="start" font-family="Courier New" font-size="10" fill="#8ec9a4">ufw · fail2ban</text>
  <text x="70"  y="294" text-anchor="start" font-family="Courier New" font-size="10" fill="#8ec9a4">systemd · journald</text>
  <text x="70"  y="310" text-anchor="start" font-family="Courier New" font-size="10" fill="#8ec9a4">2 vCPU · 2 GB RAM · 20 GB</text>
  <!-- NAT adapter badge -->
  <rect x="60" y="330" width="170" height="16" fill="rgba(90,143,110,.18)" rx="4"/>
  <text x="145" y="342" text-anchor="middle" font-family="Courier New" font-size="9" fill="#5a8f6e">enp0s3: NAT → internet</text>

  <!-- ── VM-CLIENTE ── -->
  <rect x="414" y="160" width="278" height="188" fill="rgba(100,210,255,.05)" rx="7" stroke="rgba(100,210,255,.4)" stroke-width="1.5"/>
  <!-- Header bar -->
  <rect x="414" y="160" width="278" height="28" fill="rgba(100,210,255,.14)" rx="7"/>
  <rect x="414" y="174" width="278" height="14" fill="rgba(100,210,255,.14)"/>
  <text x="553" y="179" text-anchor="middle" font-family="Courier New" font-size="12" font-weight="900" fill="#64d2ff">VM-CLIENTE</text>
  <text x="553" y="204" text-anchor="middle" font-family="Courier New" font-size="10" fill="#8ec9a4">Ubuntu Server 24.04 LTS</text>
  <text x="553" y="220" text-anchor="middle" font-family="Courier New" font-size="11" font-weight="700" fill="#64d2ff">192.168.100.2 / 24</text>
  <!-- Divider -->
  <line x1="428" y1="232" x2="678" y2="232" stroke="rgba(100,210,255,.2)" stroke-width="1"/>
  <text x="428" y="248" text-anchor="start" font-family="Courier New" font-size="10" font-weight="700" fill="#ffd166">Ferramentas:</text>
  <text x="428" y="264" text-anchor="start" font-family="Courier New" font-size="10" fill="#8ec9a4">ssh · curl · wget · nc</text>
  <text x="428" y="279" text-anchor="start" font-family="Courier New" font-size="10" fill="#8ec9a4">dig · nslookup · host</text>
  <text x="428" y="294" text-anchor="start" font-family="Courier New" font-size="10" fill="#8ec9a4">ss · nmap · tcpdump</text>
  <text x="428" y="310" text-anchor="start" font-family="Courier New" font-size="10" fill="#8ec9a4">2 vCPU · 2 GB RAM · 20 GB</text>

  <!-- ── VIRTUAL SWITCH ── -->
  <rect x="316" y="250" width="82" height="30" fill="rgba(255,209,102,.1)" rx="5" stroke="rgba(255,209,102,.38)" stroke-width="1"/>
  <text x="357" y="263" text-anchor="middle" font-family="Courier New" font-size="10" font-weight="700" fill="#ffd166">sw-labnet</text>
  <text x="357" y="275" text-anchor="middle" font-family="Courier New" font-size="9" fill="#ffd166">virtual</text>

  <!-- Connections VM-SERVIDOR ↔ switch ↔ VM-CLIENTE -->
  <line x1="326" y1="265" x2="316" y2="265" stroke="#39ff7a" stroke-width="2" marker-end="url(#tga)"/>
  <line x1="398" y1="265" x2="414" y2="265" stroke="#64d2ff" stroke-width="2" marker-end="url(#tga)"/>

  <!-- Figcaption-style note -->
  <text x="370" y="392" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5a8f6e">VM-SERVIDOR tem 2 adaptadores: enp0s3 (NAT→internet) + enp0s8 (rede interna labnet)</text>
</svg>
<figcaption>Fig. Lab - Topologia VirtualBox recomendada. Dois adaptadores por VM: NAT para acesso à internet e Rede Interna para comunicação entre VMs.</figcaption>
</div>
</section>

<section class="reference" id="glossario">
<div class="module-title"><span class="num">Glossário</span><h2>Glossário técnico do curso</h2></div>
<p class="lead">Termos essenciais que aparecem ao longo do curso, explicados no contexto de Linux e Engenharia de Redes.</p>
<div class="terms-grid">
<dl class="term"><dt>Kernel</dt><dd>Núcleo do SO. Gerencia CPU, memória, dispositivos, rede e filesystem. Roda em Ring 0 (modo privilegiado).</dd></dl>
<dl class="term"><dt>Shell</dt><dd>Interpretador de comandos entre usuário e kernel. Faz expansão de variáveis, globs e cria processos (fork/exec).</dd></dl>
<dl class="term"><dt>Syscall</dt><dd>Chamada de sistema - solicitação controlada de user space ao kernel para acessar recursos (I/O, rede, processo).</dd></dl>
<dl class="term"><dt>Daemon</dt><dd>Processo de serviço em background, sem terminal associado. Exemplos: sshd, nginx, systemd-networkd, cron.</dd></dl>
<dl class="term"><dt>Inode</dt><dd>Estrutura interna que armazena metadados de arquivo: permissões, dono, timestamps, tamanho e ponteiros de blocos. O nome do arquivo é separado do inode.</dd></dl>
<dl class="term"><dt>FHS</dt><dd>Filesystem Hierarchy Standard - padrão que define onde cada tipo de arquivo deve estar no Linux (/etc, /var, /usr, etc.).</dd></dl>
<dl class="term"><dt>PID / PPID</dt><dd>Process ID / Parent Process ID. Números inteiros únicos que identificam cada processo e seu processo pai.</dd></dl>
<dl class="term"><dt>UID / GID</dt><dd>User ID / Group ID. Inteiros usados pelo kernel para controle de acesso. UID 0 = root (superusuário).</dd></dl>
<dl class="term"><dt>Namespace</dt><dd>Mecanismo de isolamento do kernel para processos: rede, PID, mount, UTS, IPC, user. Base para containers (Docker/LXC).</dd></dl>
<dl class="term"><dt>cgroup</dt><dd>Control Group - agrupa processos para limitar uso de CPU, memória e I/O. systemd usa cgroups para cada unidade.</dd></dl>
<dl class="term"><dt>POSIX</dt><dd>Portable Operating System Interface - conjunto de padrões IEEE para compatibilidade entre sistemas Unix-like.</dd></dl>
<dl class="term"><dt>systemd</dt><dd>Init system moderno (PID 1 no Linux). Gerencia unidades (.service, .socket, .timer), paraleliza boot e integra journald.</dd></dl>
<dl class="term"><dt>journald</dt><dd>Daemon do systemd para coleta estruturada de logs. Acessado via journalctl com filtros poderosos por serviço, prioridade e tempo.</dd></dl>
<dl class="term"><dt>Mount point</dt><dd>Diretório onde um sistema de arquivos (disco, rede, virtual) é anexado à árvore única do Linux. Ex: /mnt/dados.</dd></dl>
<dl class="term"><dt>SUID / SGID</dt><dd>Set User ID / Set Group ID - bits especiais que fazem um executável rodar com privilégios do dono/grupo, não do usuário chamador.</dd></dl>
<dl class="term"><dt>PAM</dt><dd>Pluggable Authentication Modules - framework que permite configurar políticas de autenticação (senhas, limites, 2FA) de forma modular em /etc/pam.d/.</dd></dl>
<dl class="term"><dt>Socket</dt><dd>Endpoint de comunicação identificado por protocolo + IP + porta. Tipos: STREAM (TCP), DGRAM (UDP), UNIX (IPC local).</dd></dl>
<dl class="term"><dt>Netfilter</dt><dd>Framework do kernel Linux para filtrar e modificar pacotes de rede. iptables, nftables e ufw são interfaces de configuração.</dd></dl>
<dl class="term"><dt>ARP</dt><dd>Address Resolution Protocol - resolve endereço IP em MAC na mesma sub-rede. Comando: ip neigh show.</dd></dl>
<dl class="term"><dt>CIDR</dt><dd>Classless Inter-Domain Routing - notação de sub-rede com prefixo. Ex: 192.168.1.0/24 indica 256 endereços.</dd></dl>
<dl class="term"><dt>TTL (DNS)</dt><dd>Time To Live - tempo em segundos que um registro DNS pode ser cacheado. TTL baixo = propagação rápida mas mais consultas.</dd></dl>
<dl class="term"><dt>Hardening</dt><dd>Processo de reduzir a superfície de ataque de um sistema por configuração segura, remoção do desnecessário e menor privilégio.</dd></dl>
<dl class="term"><dt>fail2ban</dt><dd>Daemon que monitora logs, detecta padrões de ataque (força bruta) e injeta regras de bloqueio no firewall automaticamente.</dd></dl>
<dl class="term"><dt>TLS/SSL</dt><dd>Transport Layer Security - protocolo criptográfico para canal seguro. Usado em HTTPS, SMTPS, IMAPS. SSL está obsoleto; use TLS 1.2+.</dd></dl>
<dl class="term"><dt>Ed25519</dt><dd>Algoritmo de assinatura digital baseado em curva elíptica Edwards-25519. Recomendado para chaves SSH: rápido, pequeno e seguro.</dd></dl>
<dl class="term"><dt>BGP</dt><dd>Border Gateway Protocol (porta 179/TCP) - protocolo de roteamento entre sistemas autônomos (ASN) na internet. Roda no Linux com FRRouting.</dd></dl>
<dl class="term"><dt>tcpdump</dt><dd>Analisador de pacotes de linha de comando. Usa filtros BPF e salva capturas em formato pcap para análise no Wireshark.</dd></dl>
<dl class="term"><dt>SELinux / AppArmor</dt><dd>Módulos de segurança do kernel (LSM) que implementam Mandatory Access Control (MAC) - políticas além das permissões DAC tradicionais.</dd></dl>
<dl class="term"><dt>rsyslog</dt><dd>Daemon de logging avançado compatível com syslog. Permite filtros, templates e encaminhamento de logs a servidores remotos (SIEM).</dd></dl>
<dl class="term"><dt>MTU</dt><dd>Maximum Transmission Unit - tamanho máximo de frame/pacote em uma interface. Padrão Ethernet: 1500 bytes. MTU mismatch causa problemas silenciosos.</dd></dl>
</div>
</section>

<section class="reference" id="cheatsheet">
<div class="module-title"><span class="num">Referência Rápida</span><h2>Comandos essenciais - cheatsheet</h2></div>
<p class="lead">Referência rápida organizada por tema. Use junto com <code>man COMANDO</code> para detalhes de opções.</p>
<div class="cheat-group"><h4>Navegação e arquivos</h4>
<div class="cheat-row"><span class="cheat-cmd">ls -lah</span><span class="cheat-desc">Lista detalhada com ocultos e tamanhos legíveis</span></div>
<div class="cheat-row"><span class="cheat-cmd">find /etc -name "*.conf"</span><span class="cheat-desc">Localiza arquivos por nome recursivamente</span></div>
<div class="cheat-row"><span class="cheat-cmd">grep -rn "palavra" /var/log</span><span class="cheat-desc">Busca recursiva com número de linha</span></div>
<div class="cheat-row"><span class="cheat-cmd">tail -f /var/log/syslog</span><span class="cheat-desc">Monitora log em tempo real</span></div>
<div class="cheat-row"><span class="cheat-cmd">wc -l arquivo</span><span class="cheat-desc">Conta linhas (útil para log)</span></div>
</div>
<div class="cheat-group"><h4>Usuários e permissões</h4>
<div class="cheat-row"><span class="cheat-cmd">id ; groups</span><span class="cheat-desc">UID, GID e grupos do usuário atual</span></div>
<div class="cheat-row"><span class="cheat-cmd">chmod 750 arquivo</span><span class="cheat-desc">Define permissão em octal</span></div>
<div class="cheat-row"><span class="cheat-cmd">chown user:grupo arquivo</span><span class="cheat-desc">Altera dono e grupo</span></div>
<div class="cheat-row"><span class="cheat-cmd">find / -perm -4000 -type f 2>/dev/null</span><span class="cheat-desc">Lista binários SUID</span></div>
<div class="cheat-row"><span class="cheat-cmd">sudo -l</span><span class="cheat-desc">Permissões sudo do usuário atual</span></div>
</div>
<div class="cheat-group"><h4>Processos e serviços</h4>
<div class="cheat-row"><span class="cheat-cmd">ps aux | grep NOME</span><span class="cheat-desc">Procura processo por nome</span></div>
<div class="cheat-row"><span class="cheat-cmd">systemctl status SERVIÇO</span><span class="cheat-desc">Estado, PID e logs recentes do serviço</span></div>
<div class="cheat-row"><span class="cheat-cmd">journalctl -u SERVIÇO -f</span><span class="cheat-desc">Logs do serviço em tempo real</span></div>
<div class="cheat-row"><span class="cheat-cmd">kill -TERM PID</span><span class="cheat-desc">Encerramento controlado de processo</span></div>
<div class="cheat-row"><span class="cheat-cmd">systemctl list-units --failed</span><span class="cheat-desc">Serviços com falha</span></div>
</div>
<div class="cheat-group"><h4>Diagnóstico de rede</h4>
<div class="cheat-row"><span class="cheat-cmd">ip -brief addr</span><span class="cheat-desc">Resumo de interfaces e IPs</span></div>
<div class="cheat-row"><span class="cheat-cmd">ss -tulpen</span><span class="cheat-desc">Sockets em escuta com processo</span></div>
<div class="cheat-row"><span class="cheat-cmd">ip route get 8.8.8.8</span><span class="cheat-desc">Rota escolhida para destino</span></div>
<div class="cheat-row"><span class="cheat-cmd">dig +short DOMINIO @8.8.8.8</span><span class="cheat-desc">Resolução DNS no resolver do Google</span></div>
<div class="cheat-row"><span class="cheat-cmd">sudo tcpdump -i enp0s8 port 80</span><span class="cheat-desc">Captura HTTP em enp0s8</span></div>
<div class="cheat-row"><span class="cheat-cmd">nc -zv HOST PORTA</span><span class="cheat-desc">Testa conectividade TCP para porta</span></div>
</div>
<div class="cheat-group"><h4>Segurança e auditoria</h4>
<div class="cheat-row"><span class="cheat-cmd">sudo sshd -T | grep permitroot</span><span class="cheat-desc">Configuração efetiva do sshd</span></div>
<div class="cheat-row"><span class="cheat-cmd">sudo grep "Failed password" /var/log/auth.log | grep -oP 'from \\K\\S+' | sort | uniq -c | sort -rn</span><span class="cheat-desc">Top IPs com falha SSH</span></div>
<div class="cheat-row"><span class="cheat-cmd">sudo ufw status verbose</span><span class="cheat-desc">Estado do firewall UFW</span></div>
<div class="cheat-row"><span class="cheat-cmd">sudo fail2ban-client status sshd</span><span class="cheat-desc">IPs bloqueados por brute-force</span></div>
<div class="cheat-row"><span class="cheat-cmd">awk -F: '($3==0){print}' /etc/passwd</span><span class="cheat-desc">Contas com UID 0 (deve ser só root)</span></div>
</div>
</section>

<section id="rubrica">
<div class="module-title"><span class="num">Avaliação</span><h2>Rubrica das atividades práticas</h2></div>
<table class="table">
<thead><tr><th>Critério</th><th>Peso</th><th>Excelente (100%)</th><th>Suficiente (70%)</th><th>Insuficiente (&lt;70%)</th></tr></thead>
<tbody>
<tr><td>Compreensão conceitual</td><td>30%</td><td>Explica o recurso, relaciona com camada do modelo TCP/IP, kernel, permissões ou segurança.</td><td>Explica com pequenas imprecisões.</td><td>Apenas copia comandos sem explicar.</td></tr>
<tr><td>Execução técnica</td><td>30%</td><td>Executa corretamente, registra saída real, evita ações destrutivas.</td><td>Executa com ajuda externa documentada.</td><td>Executa sem validar ou documenta saída falsa.</td></tr>
<tr><td>Análise crítica</td><td>25%</td><td>Interpreta saída, identifica riscos e propõe melhoria.</td><td>Interpreta saída sem aprofundamento.</td><td>Não diferencia saída esperada de erro.</td></tr>
<tr><td>Organização e reprodutibilidade</td><td>15%</td><td>Relatório claro, com evidências reais e passos reprodutíveis.</td><td>Relatório completo mas pouco estruturado.</td><td>Entrega sem estrutura ou evidências.</td></tr>
</tbody>
</table>
<p class="footer-note">Curso Linux Essentials &amp; Security - Prof. Dr. Laerte Peotta de Melo - v3.0</p>
</section>
`,S={"&amp;":`&`,"&lt;":`<`,"&gt;":`>`,"&quot;":`"`,"&#39;":`'`},C=e=>e.replace(/&(amp|lt|gt|quot|#39);/g,e=>S[e]);function w(){let e=[],t=/<section[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g,n;for(;n=t.exec(x);){let t=n[2],r=t.match(/<div class="module-title"><span class="num">([^<]*)<\/span><h2>([\s\S]*?)<\/h2><\/div>\s*/);t=t.replace(r[0],``);let i=t.match(/^<p class="lead">([\s\S]*?)<\/p>\s*/);i&&(t=t.slice(i[0].length));let a=t.match(/<!-- avaliação (m\d) -->/);a&&(t=t.replace(a[0],``)),e.push({id:n[1],kicker:C(r[1]),titulo:C(r[2]),lead:i?i[1]:null,html:t.trim(),avaliacao:a?a[1]:null})}return e}var T=w(),E=[`m1`,`m2`,`m3`,`m4`],D=(e,t,n)=>({id:e,label:t,secoes:[...n.map((t,n)=>({id:`${e}-a${n+1}`,label:t})),{id:`quiz-${e}`,label:`Avaliação do módulo`}]}),O=[{id:`topo`,label:`Curso`,secoes:[{id:`dashboard`,label:`Dashboard`},{id:`mapa`,label:`Mapa do curso`}]},D(`m1`,`1 · Fundamentos Linux`,[`Unix, GNU/Linux e distribuições`,`Kernel, shell e syscalls`,`Hierarquia de diretórios (FHS)`,`Navegação, arquivos e pipes`]),D(`m2`,`2 · Administração Linux`,[`Usuários, grupos e identidade`,`Permissões em arquivos`,`Processos e serviços`,`Pacotes, logs e cron`]),D(`m3`,`3 · Linux para Redes`,[`Interfaces, endereços e modelo TCP/IP`,`Portas, sockets e serviços`,`DNS e resolução de nomes`,`Rotas, troubleshooting e captura`]),D(`m4`,`4 · Segurança Linux`,[`Princípios de hardening`,`Logs e investigação de autenticação`,`Firewall de host`,`SSH seguro e auditoria defensiva`]),{id:`diretorios`,label:`Referências`,secoes:[{id:`diretorios`,label:`Diretórios`},{id:`permissoes`,label:`Permissões`},{id:`lab`,label:`Ambiente de laboratório`},{id:`glossario`,label:`Glossário técnico`},{id:`cheatsheet`,label:`Referência rápida`},{id:`rubrica`,label:`Rubrica de avaliação`}]}],k=[{dt:`01 · Fundamentos`,dd:`Kernel, shell, FHS, navegação e documentação.`},{dt:`02 · Administração`,dd:`Usuários, permissões, processos, pacotes e logs.`},{dt:`03 · Redes`,dd:`Interfaces, DNS, rotas, portas e diagnóstico TCP/IP.`},{dt:`04 · Segurança`,dd:`Hardening, SSH, firewall, auditoria e fail2ban.`}];function A(){return(0,c.jsx)(`section`,{className:`hero guide-hero`,id:`topo`,"aria-labelledby":`inicio`,children:(0,c.jsxs)(`div`,{className:`container hero-grid`,children:[(0,c.jsxs)(`div`,{className:`hero-copy`,children:[(0,c.jsx)(`p`,{className:`eyebrow`,children:`Curso online · Linux · Redes · Segurança`}),(0,c.jsx)(`h1`,{id:`inicio`,children:`Linux Essentials & Security`}),(0,c.jsx)(`p`,{className:`hero-text`,children:`Curso voltado para alunos de Engenharia de Redes: fundamentos do SO, administração, diagnóstico de redes e segurança defensiva em ambientes reais com Linux.`}),(0,c.jsxs)(`div`,{className:`hero-actions`,children:[(0,c.jsx)(`a`,{className:`button button-primary`,href:`#m1`,children:`Começar pelo Módulo 1`}),(0,c.jsx)(`a`,{className:`button button-ghost`,href:`#dashboard`,children:`Ver meu progresso`})]})]}),(0,c.jsx)(`dl`,{className:`card hero-summary`,children:k.map(e=>(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`dt`,{children:e.dt}),(0,c.jsx)(`dd`,{children:e.dd})]},e.dt))})]})})}function j(){let[e,t]=(0,s.useState)({m1:0,m2:0,m3:0,m4:0});(0,s.useEffect)(()=>{let e={};E.forEach(t=>{try{e[t]=Number(localStorage.getItem(`linux-course-${t}`)||0)}catch{e[t]=0}}),t(e),window.ptTerminal?.()},[]);let n=(e,n)=>t(t=>({...t,[e]:n}));return(0,c.jsxs)(a,{toc:O,brandSub:`cursos / Linux Essentials & Security`,menuLabel:`Seções do curso`,hero:(0,c.jsx)(A,{}),children:[(0,c.jsxs)(`p`,{className:`callout`,children:[(0,c.jsx)(`strong`,{children:`Critério pedagógico:`}),` nenhum comando aparece sem finalidade. O aluno deve saber `,(0,c.jsx)(`em`,{children:`o que`}),` está observando, `,(0,c.jsx)(`em`,{children:`por que`}),` aquele comando existe e `,(0,c.jsx)(`em`,{children:`qual risco`}),` está sendo gerenciado.`]}),(0,c.jsxs)(`p`,{className:`callout`,children:[(0,c.jsx)(`strong`,{children:`Carga horária:`}),` 40 horas.`,` `,(0,c.jsx)(`strong`,{children:`Pré-requisitos:`}),` noções de redes (modelo TCP/IP, endereço IPv4 e máscara de sub-rede) e um computador com virtualização habilitada, 8 GB de RAM e 50 GB livres em disco para as duas máquinas virtuais do laboratório. Não é necessário conhecer Linux.`]}),(0,c.jsx)(i,{id:`dashboard`,kicker:`Painel`,title:`Dashboard do aluno`,children:(0,c.jsx)(m,{notas:e})}),T.map(e=>(0,c.jsxs)(i,{id:e.id,kicker:e.kicker,title:e.titulo,lead:e.lead&&(0,c.jsx)(`span`,{dangerouslySetInnerHTML:{__html:e.lead}}),className:E.includes(e.id)?`curso-modulo`:void 0,children:[(0,c.jsx)(`div`,{className:`curso-conteudo`,dangerouslySetInnerHTML:{__html:e.html}}),e.avaliacao&&(0,c.jsx)(b,{modulo:e.avaliacao,onNota:n})]},e.id))]})}var M=document.getElementById(`root`),N=(0,c.jsx)(s.StrictMode,{children:(0,c.jsx)(j,{})});M.hasChildNodes()?(0,o.hydrateRoot)(M,N):(0,o.createRoot)(M).render(N);