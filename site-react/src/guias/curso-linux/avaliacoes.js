// Avaliações dos módulos do curso Linux Essentials & Security (guias/index-linux.html).
// Cada questão: [enunciado, [alternativas], índice da correta].
export const CABECALHOS = {
  "m1": {
    "titulo": "Avaliação do módulo - Fundamentos Linux",
    "texto": "10 questões objetivas. Aprovação: 70 % (7/10)."
  },
  "m2": {
    "titulo": "Avaliação do módulo - Administração Linux",
    "texto": "10 questões objetivas. Aprovação: 70 % (7/10)."
  },
  "m3": {
    "titulo": "Avaliação do módulo - Linux para Redes",
    "texto": "10 questões objetivas. Aprovação: 70 % (7/10)."
  },
  "m4": {
    "titulo": "Avaliação do módulo - Segurança Linux",
    "texto": "10 questões objetivas. Aprovação: 70 % (7/10)."
  }
};

export const QUESTOES = {
"m1":[
["Em uma distribuição GNU/Linux, qual alternativa descreve corretamente a relação entre kernel, shell e distribuição?",["Kernel é o interpretador de comandos; shell acessa o hardware diretamente.","Kernel gerencia recursos; shell interpreta comandos; distribuição integra kernel, ferramentas, pacotes e configuração.","Distribuição substitui o kernel quando há interface gráfica instalada.","Shell é responsável direto por memória, drivers e escalonamento de processos."],1],
["Qual evidência é mais adequada para identificar a distribuição Linux instalada?",["chmod 755 /etc","cat /etc/os-release","kill -TERM 1","ls /tmp"],1],
["Por que /proc não deve ser tratado como um diretório comum em disco?",["Porque é uma visão virtual do kernel gerada dinamicamente, sem dados persistentes.","Porque armazena apenas documentos dos usuários.","Porque contém somente pacotes instalados pelo gerenciador.","Porque é exclusivo para arquivos de mídia e fontes."],0],
["Qual sequência representa corretamente a execução de um comando no Linux?",["Usuário → Shell → Programa → Syscall → Kernel → Hardware","Hardware → navegador → editor de texto → usuário","Usuário → /var → /home → pacote → kernel","DNS → chmod → sudo → arquivo → disco"],0],
["O que é uma syscall (chamada de sistema) no contexto do Linux?",["Um comando de rede para testar latência entre hosts.","Uma solicitação controlada de um programa em user space para serviços do kernel.","Um script de shell que substitui comandos externos.","Um arquivo de configuração do systemd para serviços."],1],
["Qual comando mostra as chamadas de sistema realizadas por um programa?",["chmod -R 755","strace -c ls","cat /etc/os-release","systemctl status"],1],
["Para um engenheiro de redes, qual diretório Linux contém as configurações de interface de rede?",["Somente em /home/usuario","Em /etc (ex: /etc/network/, /etc/netplan/) e em /sys/class/net/","/tmp/interfaces","/boot/grub/"],1],
["Qual afirmação sobre /sys/class/net está correta?",["É um diretório em disco com arquivos permanentes sobre interfaces de rede.","É um sistema de arquivos virtual que expõe atributos de interfaces de rede gerenciados pelo kernel.","Contém scripts de inicialização de rede do systemd.","Substitui /etc/network/interfaces em todas as distribuições."],1],
["Qual shell é o padrão mais comum em servidores Linux e scripts de administração?",["fish","zsh","bash","dash"],2],
["O que acontece quando o shell recebe um comando do usuário?",["Ele acessa o hardware diretamente via driver embutido.","Ele faz fork do processo, usa exec para carregar o binário e o processo filho faz syscalls ao kernel.","Ele ignora o kernel e executa o comando diretamente na RAM.","Ele envia o comando por socket para o systemd processar."],1]
],
"m2":[
["UID e GID são importantes porque:",["Definem identidade de usuário e grupo usada pelo kernel no controle de acesso a arquivos e processos.","Indicam apenas a versão do kernel em uso.","Substituem endereços IP na identificação de hosts.","São parâmetros de otimização de CPU do scheduler."],0],
["Em diretórios, a permissão x (execute) permite principalmente:",["Executar o diretório como binário ELF.","Traversar o diretório no caminho e acessar entradas conhecidas.","Criptografar automaticamente todos os arquivos dentro.","Impedir que root acesse os arquivos do diretório."],1],
["Qual interpretação de chmod 750 está correta?",["Dono rwx (7), grupo r-x (5), outros sem acesso (0).","Dono r-- (4), grupo rw- (6), outros rwx (7) - totalmente errado.","Todos os usuários têm rwx completo.","Dono sem acesso, grupo total, outros somente leitura."],0],
["Por que /etc/shadow deve ser legível apenas por root?",["Porque contém hashes de senhas que podem ser atacados offline se expostos.","Porque é grande demais para usuários normais abrirem.","Porque contém configurações de firewall sensíveis.","Porque o systemd precisa de acesso exclusivo a ele."],0],
["O que ocorre com novos arquivos criados em diretório com bit SGID ativado?",["Herdam o grupo do diretório, facilitando colaboração entre membros do mesmo grupo.","Ficam com permissão 777 automaticamente.","São criados somente como root.","Ficam imutáveis e não podem ser removidos."],0],
["Para verificar estado e logs de um serviço systemd, a combinação mais adequada é:",["systemctl status + journalctl -u","touch e mkdir apenas","cat /proc/cpuinfo e chmod","tar e gzip"],0],
["O que significa um processo no estado Z (zombie)?",["Processo rodando com prioridade máxima consumindo toda a CPU.","Processo finalizado cujo pai ainda não coletou o código de saída com wait().","Processo dormindo aguardando I/O de rede.","Processo parado por SIGSTOP aguardando SIGCONT."],1],
["Qual a diferença entre SIGTERM e SIGKILL?",["SIGTERM pode ser capturado pelo processo, permitindo limpeza; SIGKILL não pode ser ignorado e termina imediatamente.","SIGTERM é mais forte que SIGKILL e sempre funciona primeiro.","SIGKILL reinicia o processo; SIGTERM apenas o pausa.","São equivalentes, apenas têm números diferentes."],0],
["Por que atualização de pacotes em servidor deve ser planejada?",["Pode alterar dependências, comportamento de serviços e exigir reinicialização, impactando disponibilidade.","Nunca altera o comportamento do sistema operacional.","Remove todos os logs automaticamente ao concluir.","Impede qualquer vulnerabilidade por si só sem necessidade de testes."],0],
["O que faz o logrotate no Linux?",["Rotaciona, comprime e expira arquivos de log para evitar que /var/log encha o disco.","Criptografa logs de autenticação para conformidade com LGPD.","Copia logs em tempo real para servidor remoto via syslog.","Converte logs do systemd em formato XML para análise."],0]
],
"m3":[
["Qual comando mostra endereços IP configurados nas interfaces de rede?",["ip addr show","passwd -l","chmod -R 777","journalctl -p err"],0],
["Se ping para 8.8.8.8 funciona, mas ping para www.unb.br falha com 'Name or service not known', o diagnóstico inicial deve focar em:",["Problema de DNS/resolução de nomes - conectividade IP está funcionando.","Permissão SUID em /bin/ping.","Compactação tar corrompida.","Diretório /home cheio."],0],
["O comando ss -tulpen é útil para:",["Listar sockets TCP/UDP em escuta com o processo associado e porta.","Criar novos usuários no sistema.","Alterar senha de contas de serviço.","Montar dispositivos de armazenamento externo."],0],
["Qual informação ip route get 8.8.8.8 fornece?",["Qual rota (interface, gateway) o sistema usaria para chegar a 8.8.8.8.","Quais usuários estão conectados ao sistema.","Quais arquivos têm permissão 777 no sistema.","Qual editor de texto está configurado como padrão."],0],
["Um troubleshooting de rede criterioso deve validar em ordem:",["Interface → IP → Rota → DNS → Porta → Aplicação","Apenas reinstalação do kernel se houver problema.","Somente aparência e tema do terminal.","Apenas executar rm -rf e reconfigurar."],0],
["O arquivo /etc/resolv.conf configura:",["Os servidores DNS que o sistema usa para resolver nomes.","As permissões de arquivos temporários em /tmp.","As interfaces de rede com endereços estáticos.","Os usuários com permissão de acesso remoto SSH."],0],
["Qual afirmação sobre o socket de rede está correta?",["Um socket é identificado pela combinação protocolo + IP local + porta local + IP remoto + porta remota.","Socket é sinônimo de arquivo de configuração de interface.","Porta e socket são termos intercambiáveis sem diferença técnica.","Sockets existem apenas para protocolo UDP."],0],
["Por que traceroute pode mostrar asteriscos (*) em alguns saltos?",["Porque roteadores podem descartar ou não responder a pacotes TTL-exceeded por política de filtragem.","Porque o comando requer privilégios de root para mostrar todos os saltos.","Porque a rota não tem gateway padrão configurado.","Porque o DNS falhou na resolução dos nomes dos roteadores."],0],
["Qual comando lista processos que estão ouvindo em portas de rede com seus PIDs?",["ss -tulpen ou lsof -i -P -n","cat /etc/hosts","df -hT","find / -perm -4000"],0],
["O que diferencia a interface lo (loopback) das interfaces físicas?",["lo é uma interface virtual que aponta para o próprio host (127.0.0.1); nunca trafega dados em rede física.","lo é uma interface de backup ativada quando a física falha.","lo tem endereço MAC como qualquer interface Ethernet.","lo é criada pelo NetworkManager para redes sem fio."],0]
],
"m4":[
["Hardening de servidor Linux significa:",["Reduzir superfície de ataque com configuração segura, menor privilégio e remoção do desnecessário.","Instalar todos os serviços disponíveis para ter redundância.","Apagar logs para liberar espaço em /var.","Abrir todas as portas para facilitar testes de conectividade."],0],
["Qual fonte é mais adequada para investigar eventos de autenticação em sistemas com systemd?",["journalctl (filtrando por _COMM=sshd ou -u ssh)","mkdir /var/log/novo","echo 'ok' > /etc/passwd","tree /usr/share"],0],
["No firewall de host com iptables/nftables, a chain INPUT trata:",["Tráfego destinado ao próprio host (pacotes que chegam e são processados localmente).","Arquivos criados no diretório /tmp.","Usuários membros do grupo sudo.","Tamanho máximo de memória RAM utilizada."],0],
["Uma configuração segura de SSH deve incluir:",["Chaves públicas, PermitRootLogin no, PasswordAuthentication no e logs auditados.","Root com senha simples para facilitar acesso de emergência.","Desativar todo registro de eventos para melhorar performance.","Chave privada compartilhada no repositório Git do projeto."],0],
["Por que logs de autenticação devem ser preservados e protegidos?",["Permitem correlacionar usuário, horário, origem IP, ação e resultado para investigação de incidentes.","Substituem completamente o uso de firewall.","Criam contas de usuário automaticamente ao crescer.","Impedem qualquer ataque por si só sem outras medidas."],0],
["Por que binários SUID devem ser revisados periodicamente?",["Um binário SUID vulnerável pode ser explorado para obter privilégios de root a partir de conta limitada.","Binários SUID consomem mais CPU do que binários normais.","SUID impede que o systemd inicie serviços corretamente.","Apenas root pode executar binários SUID."],0],
["O que faz o fail2ban em um servidor Linux?",["Monitora logs, detecta tentativas repetidas de autenticação e bloqueia IPs ofensores via firewall.","Cria usuários temporários para testes de penetração.","Comprime automaticamente logs maiores que 1 GB.","Substitui o daemon SSH por uma versão mais segura."],0],
["Por que PermitRootLogin deve ser 'no' em /etc/ssh/sshd_config?",["Porque força o uso de contas com nome de usuário + sudo, dificultando ataques de força bruta direcionados ao root.","Porque root não existe em sistemas Linux modernos.","Porque o root não tem chave pública por padrão.","Porque o SSH não suporta autenticação de root tecnicamente."],0],
["Qual a diferença entre iptables e ufw?",["iptables configura as regras do Netfilter, no kernel; ufw é uma interface simplificada sobre iptables/nftables.","São equivalentes - apenas têm sintaxes diferentes para o mesmo binário.","ufw é mais seguro por usar criptografia; iptables não.","iptables foi removido do Linux e substituído por ufw."],0],
["Qual vantagem de usar chave pública SSH em vez de senha?",["Elimina a possibilidade de ataque de força bruta online sobre credenciais, pois a autenticação é criptográfica.","Chave pública torna o SSH mais lento, mas mais legível.","Senha é mais segura porque pode ser trocada a qualquer momento.","Chave pública só funciona na mesma sub-rede do servidor."],0]
]
};
