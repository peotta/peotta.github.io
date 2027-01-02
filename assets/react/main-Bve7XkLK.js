import{M as e,N as t,T as n}from"./tema-escuro-Bqjlh_s2.js";import{s as r,u as i}from"./theme-unb-guia-G2AsMOHp.js";var a=t(),o=e(),s={linux:{arquivo:`guias/linux.html`,eyebrow:`Linux • Shell • Redes • Operação • Troubleshooting`,titulo:`Comandos Linux para Administração de Redes`,brandSub:`guias / comandos Linux`,nota:`<b>Boa prática:</b> comandos de consulta podem ser usados livremente em laboratórios. Comandos que alteram IP, rotas, firewall, interfaces, serviços ou NAT devem ser testados antes e aplicados com controle de mudança. Comandos com <strong>sudo</strong> exigem privilégios administrativos.`,vejaTambem:{href:`/guias/windows-redes.html`,label:`Guia Windows`}},"windows-redes":{arquivo:`guias/windows-redes.html`,eyebrow:`Windows • PowerShell • Redes • Troubleshooting`,titulo:`Comandos Windows para Administração de Redes`,brandSub:`guias / comandos Windows`,nota:`<b>Boa prática:</b> comandos de consulta podem ser usados livremente em laboratórios. Comandos que alteram IP, rotas, firewall, interfaces, serviços ou políticas devem ser testados antes e aplicados com controle de mudança. Comandos marcados com <strong>[Admin]</strong> requerem prompt elevado.`,vejaTambem:{href:`/guias/linux.html`,label:`Guia Linux`}}},c={linux:`<!-- Conteúdo de guias/linux.html: uma <section> por tema. -->
<!-- hero
<span class="eyebrow">Linux • Shell • Redes • Operação • Troubleshooting</span>
      <h1>Comandos Linux para Administração de Redes</h1>
      <div class="note"><b>Boa prática:</b> comandos de consulta podem ser usados livremente em laboratórios. Comandos que alteram IP, rotas, firewall, interfaces, serviços ou NAT devem ser testados antes e aplicados com controle de mudança. Comandos com <strong>sudo</strong> exigem privilégios administrativos.</div>
-->
<section class="section" id="inventario">
      <div class="section-title"><div><span class="section-kicker">🧭 Tema 01</span><h2>Inventário e Identificação da Rede</h2><p>Comandos para descobrir interfaces, endereços, rotas, gateways, nomes e estado geral da conectividade.</p></div><button class="copy-section" data-target="code-inventario">Copiar bloco</button></div>
      <div class="terminal"><div class="bar"><span></span><span></span><span></span><b>comandos-inventario.sh</b></div><pre><code id="code-inventario"><span class="sh-comment"># 01. Identificação do host - Mostra hostname, sistema operacional, kernel e arquitetura.</span>
<span class="sh-cmd">hostnamectl</span>

<span class="sh-comment"># 02. Kernel e plataforma - Exibe versão do kernel e informações de arquitetura.</span>
<span class="sh-cmd">uname</span> <span class="sh-flag">-a</span>

<span class="sh-comment"># 03. Endereços por interface - Lista interfaces, endereços IPv4/IPv6, MAC address e estado operacional.</span>
<span class="sh-cmd">ip</span> <span class="sh-sub">addr</span> <span class="sh-sub">show</span>
<span class="sh-cmd">ip</span> <span class="sh-flag">-brief</span> <span class="sh-sub">addr</span>

<span class="sh-comment"># 04. Estado de enlaces - Mostra interfaces, MTU, flags e estado UP/DOWN.</span>
<span class="sh-cmd">ip</span> <span class="sh-sub">link</span> <span class="sh-sub">show</span>
<span class="sh-cmd">ip</span> <span class="sh-flag">-s</span> <span class="sh-sub">link</span> <span class="sh-sub">show</span> eth0

<span class="sh-comment"># 05. Tabela de rotas - Exibe rota padrão, rotas específicas e próximo salto.</span>
<span class="sh-cmd">ip</span> <span class="sh-sub">route</span> <span class="sh-sub">show</span>
<span class="sh-cmd">ip</span> <span class="sh-sub">route</span> <span class="sh-sub">get</span> 8.8.8.8

<span class="sh-comment"># 06. Resumo pelo NetworkManager - Lista dispositivos, conexões e perfis gerenciados pelo NetworkManager.</span>
<span class="sh-cmd">nmcli</span> <span class="sh-sub">device</span> <span class="sh-sub">status</span>
<span class="sh-cmd">nmcli</span> <span class="sh-sub">connection</span> <span class="sh-sub">show</span>

<span class="sh-comment"># 07. Características físicas da interface - Mostra velocidade, duplex, autonegociação e estatísticas da NIC.</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">ethtool</span> eth0
<span class="sh-sudo">sudo</span> <span class="sh-cmd">ethtool</span> <span class="sh-flag">-S</span> eth0

<span class="sh-comment"># 08. Interfaces do kernel - Lista interfaces reconhecidas pelo kernel Linux.</span>
<span class="sh-cmd">ls</span> <span class="sh-flag">-la</span> /sys/class/net
<span class="sh-cmd">cat</span> /sys/class/net/eth0/operstate</code></pre></div>
      <div class="details-card"><h3>Mapa rápido de uso</h3><table><thead><tr><th>#</th><th>Comando</th><th>Finalidade</th><th>Aplicação prática</th></tr></thead><tbody><tr class="cmd-row" data-search="inventário e identificação da rede hostnamectl identificação do host mostra hostname, sistema operacional, kernel e arquitetura. use para documentar servidores e estações antes de iniciar manutenção."><td class="num">01</td><td><b>hostnamectl</b><span>Identificação do host</span></td><td>Mostra hostname, sistema operacional, kernel e arquitetura.</td><td>Use para documentar servidores e estações antes de iniciar manutenção.</td></tr><tr class="cmd-row" data-search="inventário e identificação da rede uname kernel e plataforma exibe versão do kernel e informações de arquitetura. útil para compatibilidade de drivers, módulos e troubleshooting."><td class="num">02</td><td><b>uname</b><span>Kernel e plataforma</span></td><td>Exibe versão do kernel e informações de arquitetura.</td><td>Útil para compatibilidade de drivers, módulos e troubleshooting.</td></tr><tr class="cmd-row" data-search="inventário e identificação da rede ip addr endereços por interface lista interfaces, endereços ipv4/ipv6, mac address e estado operacional. substitui o antigo ifconfig na maioria das distribuições modernas."><td class="num">03</td><td><b>ip addr</b><span>Endereços por interface</span></td><td>Lista interfaces, endereços IPv4/IPv6, MAC address e estado operacional.</td><td>Substitui o antigo ifconfig na maioria das distribuições modernas.</td></tr><tr class="cmd-row" data-search="inventário e identificação da rede ip link estado de enlaces mostra interfaces, mtu, flags e estado up/down. use para validar cabos, links virtuais, vlans e interfaces desativadas."><td class="num">04</td><td><b>ip link</b><span>Estado de enlaces</span></td><td>Mostra interfaces, MTU, flags e estado UP/DOWN.</td><td>Use para validar cabos, links virtuais, VLANs e interfaces desativadas.</td></tr><tr class="cmd-row" data-search="inventário e identificação da rede ip route tabela de rotas exibe rota padrão, rotas específicas e próximo salto. primeiro comando para investigar ausência de conectividade fora da sub-rede local."><td class="num">05</td><td><b>ip route</b><span>Tabela de rotas</span></td><td>Exibe rota padrão, rotas específicas e próximo salto.</td><td>Primeiro comando para investigar ausência de conectividade fora da sub-rede local.</td></tr><tr class="cmd-row" data-search="inventário e identificação da rede nmcli resumo pelo networkmanager lista dispositivos, conexões e perfis gerenciados pelo networkmanager. muito útil em desktops, notebooks e servidores que usam networkmanager."><td class="num">06</td><td><b>nmcli</b><span>Resumo pelo NetworkManager</span></td><td>Lista dispositivos, conexões e perfis gerenciados pelo NetworkManager.</td><td>Muito útil em desktops, notebooks e servidores que usam NetworkManager.</td></tr><tr class="cmd-row" data-search="inventário e identificação da rede ethtool características físicas da interface mostra velocidade, duplex, autonegociação e estatísticas da nic. ajuda a detectar problemas de cabo, duplex mismatch e limitações de velocidade."><td class="num">07</td><td><b>ethtool</b><span>Características físicas da interface</span></td><td>Mostra velocidade, duplex, autonegociação e estatísticas da NIC.</td><td>Ajuda a detectar problemas de cabo, duplex mismatch e limitações de velocidade.</td></tr><tr class="cmd-row" data-search="inventário e identificação da rede ls /sys/class/net interfaces do kernel lista interfaces reconhecidas pelo kernel linux. útil quando ferramentas de rede não mostram uma interface esperada."><td class="num">08</td><td><b>ls /sys/class/net</b><span>Interfaces do kernel</span></td><td>Lista interfaces reconhecidas pelo kernel Linux.</td><td>Útil quando ferramentas de rede não mostram uma interface esperada.</td></tr></tbody></table></div>
    </section>
<section class="section" id="conectividade">
      <div class="section-title"><div><span class="section-kicker">📡 Tema 02</span><h2>Conectividade e Diagnóstico Básico</h2><p>Testes essenciais para validar alcance, latência, perda de pacotes e caminho de rede.</p></div><button class="copy-section" data-target="code-conectividade">Copiar bloco</button></div>
      <div class="terminal"><div class="bar"><span></span><span></span><span></span><b>comandos-conectividade.sh</b></div><pre><code id="code-conectividade"><span class="sh-comment"># 01. Teste ICMP de alcance - Verifica se um host responde e mede latência básica.</span>
<span class="sh-cmd">ping</span> <span class="sh-flag">-c</span> 4 8.8.8.8
<span class="sh-cmd">ping</span> <span class="sh-flag">-c</span> 4 peotta.github.io

<span class="sh-comment"># 02. Caminho até o destino - Mostra saltos percorridos até um destino e onde pode ocorrer perda.</span>
<span class="sh-cmd">traceroute</span> 8.8.8.8
<span class="sh-cmd">tracepath</span> peotta.github.io

<span class="sh-comment"># 03. Diagnóstico contínuo de rota - Combina ping e traceroute em uma visão dinâmica.</span>
<span class="sh-cmd">mtr</span> 8.8.8.8
<span class="sh-cmd">mtr</span> <span class="sh-flag">-rw</span> peotta.github.io

<span class="sh-comment"># 04. Tabela ARP/NDP - Mostra vizinhos da camada 2 conhecidos pelo host.</span>
<span class="sh-cmd">ip</span> <span class="sh-sub">neigh</span> <span class="sh-sub">show</span>
<span class="sh-cmd">arp</span> <span class="sh-flag">-n</span>

<span class="sh-comment"># 05. Teste de aplicação HTTP/HTTPS - Valida conectividade em camada de aplicação, certificados e códigos HTTP.</span>
<span class="sh-cmd">curl</span> <span class="sh-flag">-I</span> https://peotta.github.io
<span class="sh-cmd">curl</span> <span class="sh-flag">-v</span> https://example.com

<span class="sh-comment"># 06. Teste de portas TCP/UDP - Verifica se uma porta está aberta, filtrada ou recusando conexão.</span>
<span class="sh-cmd">nc</span> <span class="sh-flag">-vz</span> 192.168.1.10 22
<span class="sh-cmd">nc</span> <span class="sh-flag">-vzu</span> 192.168.1.10 53

<span class="sh-comment"># 07. Teste simples de porta TCP - Pode testar banner e conexão em portas TCP.</span>
telnet 192.168.1.10 25

<span class="sh-comment"># 08. Medição de banda - Mede vazão TCP/UDP entre cliente e servidor.</span>
<span class="sh-comment"># no servidor</span>
<span class="sh-cmd">iperf3</span> <span class="sh-flag">-s</span>
<span class="sh-comment"># no cliente</span>
<span class="sh-cmd">iperf3</span> <span class="sh-flag">-c</span> 192.168.1.10 <span class="sh-flag">-P</span> 4</code></pre></div>
      <div class="details-card"><h3>Mapa rápido de uso</h3><table><thead><tr><th>#</th><th>Comando</th><th>Finalidade</th><th>Aplicação prática</th></tr></thead><tbody><tr class="cmd-row" data-search="conectividade e diagnóstico básico ping teste icmp de alcance verifica se um host responde e mede latência básica. use com contagem limitada em produção para não gerar tráfego desnecessário."><td class="num">01</td><td><b>ping</b><span>Teste ICMP de alcance</span></td><td>Verifica se um host responde e mede latência básica.</td><td>Use com contagem limitada em produção para não gerar tráfego desnecessário.</td></tr><tr class="cmd-row" data-search="conectividade e diagnóstico básico traceroute / tracepath caminho até o destino mostra saltos percorridos até um destino e onde pode ocorrer perda. tracepath geralmente não exige privilégios elevados."><td class="num">02</td><td><b>traceroute / tracepath</b><span>Caminho até o destino</span></td><td>Mostra saltos percorridos até um destino e onde pode ocorrer perda.</td><td>tracepath geralmente não exige privilégios elevados.</td></tr><tr class="cmd-row" data-search="conectividade e diagnóstico básico mtr diagnóstico contínuo de rota combina ping e traceroute em uma visão dinâmica. excelente para identificar perda intermitente por salto."><td class="num">03</td><td><b>mtr</b><span>Diagnóstico contínuo de rota</span></td><td>Combina ping e traceroute em uma visão dinâmica.</td><td>Excelente para identificar perda intermitente por salto.</td></tr><tr class="cmd-row" data-search="conectividade e diagnóstico básico arp / ip neigh tabela arp/ndp mostra vizinhos da camada 2 conhecidos pelo host. use para investigar conflitos ip, gateway inacessível e resolução mac."><td class="num">04</td><td><b>arp / ip neigh</b><span>Tabela ARP/NDP</span></td><td>Mostra vizinhos da camada 2 conhecidos pelo host.</td><td>Use para investigar conflitos IP, gateway inacessível e resolução MAC.</td></tr><tr class="cmd-row" data-search="conectividade e diagnóstico básico curl teste de aplicação http/https valida conectividade em camada de aplicação, certificados e códigos http. mais preciso que ping quando o serviço é web."><td class="num">05</td><td><b>curl</b><span>Teste de aplicação HTTP/HTTPS</span></td><td>Valida conectividade em camada de aplicação, certificados e códigos HTTP.</td><td>Mais preciso que ping quando o serviço é web.</td></tr><tr class="cmd-row" data-search="conectividade e diagnóstico básico nc teste de portas tcp/udp verifica se uma porta está aberta, filtrada ou recusando conexão. ferramenta prática para testar serviços sem cliente específico."><td class="num">06</td><td><b>nc</b><span>Teste de portas TCP/UDP</span></td><td>Verifica se uma porta está aberta, filtrada ou recusando conexão.</td><td>Ferramenta prática para testar serviços sem cliente específico.</td></tr><tr class="cmd-row" data-search="conectividade e diagnóstico básico telnet teste simples de porta tcp pode testar banner e conexão em portas tcp. use apenas para diagnóstico; telnet como serviço remoto é inseguro."><td class="num">07</td><td><b>telnet</b><span>Teste simples de porta TCP</span></td><td>Pode testar banner e conexão em portas TCP.</td><td>Use apenas para diagnóstico; Telnet como serviço remoto é inseguro.</td></tr><tr class="cmd-row" data-search="conectividade e diagnóstico básico iperf3 medição de banda mede vazão tcp/udp entre cliente e servidor. ideal para validar desempenho real entre segmentos de rede."><td class="num">08</td><td><b>iperf3</b><span>Medição de banda</span></td><td>Mede vazão TCP/UDP entre cliente e servidor.</td><td>Ideal para validar desempenho real entre segmentos de rede.</td></tr></tbody></table></div>
    </section>
<section class="section" id="ip">
      <div class="section-title"><div><span class="section-kicker">🌐 Tema 03</span><h2>Configuração IPv4, IPv6 e Rotas</h2><p>Comandos para configurar endereços, gateways, rotas estáticas e parâmetros de rede.</p></div><button class="copy-section" data-target="code-ip">Copiar bloco</button></div>
      <div class="terminal"><div class="bar"><span></span><span></span><span></span><b>comandos-ip.sh</b></div><pre><code id="code-ip"><span class="sh-comment"># 01. Adicionar endereço IP - Configura endereço IPv4/IPv6 temporariamente em uma interface.</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">ip</span> <span class="sh-sub">addr</span> <span class="sh-sub">add</span> 192.168.10.20/24 dev eth0
<span class="sh-sudo">sudo</span> <span class="sh-cmd">ip</span> <span class="sh-sub">addr</span> <span class="sh-sub">add</span> 2001:db8:10::20/64 dev eth0

<span class="sh-comment"># 02. Ativar ou desativar interface - Coloca a interface em estado UP ou DOWN.</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">ip</span> <span class="sh-sub">link</span> <span class="sh-sub">set</span> eth0 <span class="sh-sub">up</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">ip</span> <span class="sh-sub">link</span> <span class="sh-sub">set</span> eth0 <span class="sh-sub">down</span>

<span class="sh-comment"># 03. Adicionar rota estática - Cria rota temporária para uma rede ou host específico.</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">ip</span> <span class="sh-sub">route</span> <span class="sh-sub">add</span> 10.20.0.0/16 via 192.168.1.1
<span class="sh-sudo">sudo</span> <span class="sh-cmd">ip</span> <span class="sh-sub">route</span> <span class="sh-sub">add</span> default via 192.168.1.1

<span class="sh-comment"># 04. Remover rota - Remove rota incorreta ou obsoleta da tabela de roteamento.</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">ip</span> <span class="sh-sub">route</span> <span class="sh-sub">del</span> 10.20.0.0/16
<span class="sh-sudo">sudo</span> <span class="sh-cmd">ip</span> <span class="sh-sub">route</span> <span class="sh-sub">del</span> default

<span class="sh-comment"># 05. Habilitar roteamento no Linux - Permite que o host encaminhe pacotes entre interfaces.</span>
<span class="sh-sudo">sudo</span> sysctl <span class="sh-flag">-w</span> net.ipv4.ip_forward=1
<span class="sh-sudo">sudo</span> sysctl <span class="sh-flag">-w</span> net.ipv6.conf.all.forwarding=1

<span class="sh-comment"># 06. Política de roteamento - Exibe ou cria regras de roteamento baseado em origem, marcação ou tabelas.</span>
<span class="sh-cmd">ip</span> rule <span class="sh-sub">show</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">ip</span> rule <span class="sh-sub">add</span> from 192.168.10.0/24 table 100

<span class="sh-comment"># 07. Tabela de roteamento alternativa - Gerencia rotas em tabelas específicas.</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">ip</span> <span class="sh-sub">route</span> <span class="sh-sub">add</span> default via 10.0.0.1 dev eth1 table 100
<span class="sh-cmd">ip</span> <span class="sh-sub">route</span> <span class="sh-sub">show</span> table 100

<span class="sh-comment"># 08. Estado de resolução DNS por link - Mostra DNS configurado por interface e domínio de busca.</span>
<span class="sh-cmd">resolvectl</span> <span class="sh-sub">status</span>
<span class="sh-cmd">resolvectl</span> dns eth0 1.1.1.1 8.8.8.8</code></pre></div>
      <div class="details-card"><h3>Mapa rápido de uso</h3><table><thead><tr><th>#</th><th>Comando</th><th>Finalidade</th><th>Aplicação prática</th></tr></thead><tbody><tr class="cmd-row" data-search="configuração ipv4, ipv6 e rotas ip addr add adicionar endereço ip configura endereço ipv4/ipv6 temporariamente em uma interface. alterações feitas com ip geralmente não persistem após reboot."><td class="num">01</td><td><b>ip addr add</b><span>Adicionar endereço IP</span></td><td>Configura endereço IPv4/IPv6 temporariamente em uma interface.</td><td>Alterações feitas com ip geralmente não persistem após reboot.</td></tr><tr class="cmd-row" data-search="configuração ipv4, ipv6 e rotas ip link set ativar ou desativar interface coloca a interface em estado up ou down. útil após configuração manual, troubleshooting ou isolamento."><td class="num">02</td><td><b>ip link set</b><span>Ativar ou desativar interface</span></td><td>Coloca a interface em estado UP ou DOWN.</td><td>Útil após configuração manual, troubleshooting ou isolamento.</td></tr><tr class="cmd-row" data-search="configuração ipv4, ipv6 e rotas ip route add adicionar rota estática cria rota temporária para uma rede ou host específico. use para testes rápidos antes de tornar a configuração persistente."><td class="num">03</td><td><b>ip route add</b><span>Adicionar rota estática</span></td><td>Cria rota temporária para uma rede ou host específico.</td><td>Use para testes rápidos antes de tornar a configuração persistente.</td></tr><tr class="cmd-row" data-search="configuração ipv4, ipv6 e rotas ip route del remover rota remove rota incorreta ou obsoleta da tabela de roteamento. confirme a rota antes de remover para evitar perda de acesso remoto."><td class="num">04</td><td><b>ip route del</b><span>Remover rota</span></td><td>Remove rota incorreta ou obsoleta da tabela de roteamento.</td><td>Confirme a rota antes de remover para evitar perda de acesso remoto.</td></tr><tr class="cmd-row" data-search="configuração ipv4, ipv6 e rotas sysctl forwarding habilitar roteamento no linux permite que o host encaminhe pacotes entre interfaces. necessário para transformar linux em roteador, gateway ou firewall."><td class="num">05</td><td><b>sysctl forwarding</b><span>Habilitar roteamento no Linux</span></td><td>Permite que o host encaminhe pacotes entre interfaces.</td><td>Necessário para transformar Linux em roteador, gateway ou firewall.</td></tr><tr class="cmd-row" data-search="configuração ipv4, ipv6 e rotas ip rule política de roteamento exibe ou cria regras de roteamento baseado em origem, marcação ou tabelas. usado em multihoming, vpns, sd-wan simples e roteamento avançado."><td class="num">06</td><td><b>ip rule</b><span>Política de roteamento</span></td><td>Exibe ou cria regras de roteamento baseado em origem, marcação ou tabelas.</td><td>Usado em multihoming, VPNs, SD-WAN simples e roteamento avançado.</td></tr><tr class="cmd-row" data-search="configuração ipv4, ipv6 e rotas ip route table tabela de roteamento alternativa gerencia rotas em tabelas específicas. combine com ip rule para roteamento por política."><td class="num">07</td><td><b>ip route table</b><span>Tabela de roteamento alternativa</span></td><td>Gerencia rotas em tabelas específicas.</td><td>Combine com ip rule para roteamento por política.</td></tr><tr class="cmd-row" data-search="configuração ipv4, ipv6 e rotas resolvectl estado de resolução dns por link mostra dns configurado por interface e domínio de busca. muito útil em sistemas com systemd-resolved."><td class="num">08</td><td><b>resolvectl</b><span>Estado de resolução DNS por link</span></td><td>Mostra DNS configurado por interface e domínio de busca.</td><td>Muito útil em sistemas com systemd-resolved.</td></tr></tbody></table></div>
    </section>
<section class="section" id="dns">
      <div class="section-title"><div><span class="section-kicker">🔎 Tema 04</span><h2>DNS e Resolução de Nomes</h2><p>Ferramentas para consultar registros, testar servidores DNS e diagnosticar falhas de resolução.</p></div><button class="copy-section" data-target="code-dns">Copiar bloco</button></div>
      <div class="terminal"><div class="bar"><span></span><span></span><span></span><b>comandos-dns.sh</b></div><pre><code id="code-dns"><span class="sh-comment"># 01. Consulta DNS detalhada - Consulta registros A, AAAA, MX, NS, TXT e exibe detalhes da resposta.</span>
<span class="sh-cmd">dig</span> peotta.github.io A
<span class="sh-cmd">dig</span> peotta.github.io AAAA
<span class="sh-cmd">dig</span> +short peotta.github.io

<span class="sh-comment"># 02. Consulta usando DNS específico - Força a consulta em um resolvedor determinado.</span>
<span class="sh-cmd">dig</span> @8.8.8.8 peotta.github.io
<span class="sh-cmd">dig</span> @1.1.1.1 example.com MX

<span class="sh-comment"># 03. Consulta DNS rápida - Mostra resolução de nomes de forma simples.</span>
<span class="sh-cmd">host</span> peotta.github.io
<span class="sh-cmd">host</span> <span class="sh-flag">-t</span> ns example.com

<span class="sh-comment"># 04. Consulta DNS tradicional - Ferramenta clássica disponível em muitos ambientes.</span>
<span class="sh-cmd">nslookup</span> peotta.github.io
<span class="sh-cmd">nslookup</span> <span class="sh-flag">-type</span>=mx example.com

<span class="sh-comment"># 05. Ver resolvedores configurados - Mostra DNS configurado localmente, quando aplicável.</span>
<span class="sh-cmd">cat</span> /etc/resolv.conf

<span class="sh-comment"># 06. Resolução via NSS - Testa a resolução considerando /etc/hosts, DNS e ordem do nsswitch.</span>
<span class="sh-cmd">getent</span> hosts peotta.github.io
<span class="sh-cmd">getent</span> ahosts peotta.github.io

<span class="sh-comment"># 07. Logs do resolvedor - Consulta logs do systemd-resolved.</span>
<span class="sh-cmd">journalctl</span> <span class="sh-flag">-u</span> systemd-resolved <span class="sh-flag">--since</span> <span class="sh-str">&quot;1 hour ago&quot;</span>

<span class="sh-comment"># 08. Administração BIND - Controla e consulta status de servidores BIND.</span>
<span class="sh-sudo">sudo</span> rndc <span class="sh-sub">status</span>
<span class="sh-sudo">sudo</span> rndc <span class="sh-sub">reload</span></code></pre></div>
      <div class="details-card"><h3>Mapa rápido de uso</h3><table><thead><tr><th>#</th><th>Comando</th><th>Finalidade</th><th>Aplicação prática</th></tr></thead><tbody><tr class="cmd-row" data-search="dns e resolução de nomes dig consulta dns detalhada consulta registros a, aaaa, mx, ns, txt e exibe detalhes da resposta. ferramenta principal para análise dns profissional."><td class="num">01</td><td><b>dig</b><span>Consulta DNS detalhada</span></td><td>Consulta registros A, AAAA, MX, NS, TXT e exibe detalhes da resposta.</td><td>Ferramenta principal para análise DNS profissional.</td></tr><tr class="cmd-row" data-search="dns e resolução de nomes dig @servidor consulta usando dns específico força a consulta em um resolvedor determinado. use para comparar respostas entre dns interno e externo."><td class="num">02</td><td><b>dig @servidor</b><span>Consulta usando DNS específico</span></td><td>Força a consulta em um resolvedor determinado.</td><td>Use para comparar respostas entre DNS interno e externo.</td></tr><tr class="cmd-row" data-search="dns e resolução de nomes host consulta dns rápida mostra resolução de nomes de forma simples. bom para checagens rápidas durante troubleshooting."><td class="num">03</td><td><b>host</b><span>Consulta DNS rápida</span></td><td>Mostra resolução de nomes de forma simples.</td><td>Bom para checagens rápidas durante troubleshooting.</td></tr><tr class="cmd-row" data-search="dns e resolução de nomes nslookup consulta dns tradicional ferramenta clássica disponível em muitos ambientes. útil por familiaridade, embora dig seja mais completo."><td class="num">04</td><td><b>nslookup</b><span>Consulta DNS tradicional</span></td><td>Ferramenta clássica disponível em muitos ambientes.</td><td>Útil por familiaridade, embora dig seja mais completo.</td></tr><tr class="cmd-row" data-search="dns e resolução de nomes resolv.conf ver resolvedores configurados mostra dns configurado localmente, quando aplicável. em sistemas modernos, pode apontar para stub resolver local."><td class="num">05</td><td><b>resolv.conf</b><span>Ver resolvedores configurados</span></td><td>Mostra DNS configurado localmente, quando aplicável.</td><td>Em sistemas modernos, pode apontar para stub resolver local.</td></tr><tr class="cmd-row" data-search="dns e resolução de nomes getent hosts resolução via nss testa a resolução considerando /etc/hosts, dns e ordem do nsswitch. mais próximo do comportamento real de muitas aplicações."><td class="num">06</td><td><b>getent hosts</b><span>Resolução via NSS</span></td><td>Testa a resolução considerando /etc/hosts, DNS e ordem do nsswitch.</td><td>Mais próximo do comportamento real de muitas aplicações.</td></tr><tr class="cmd-row" data-search="dns e resolução de nomes journalctl dns logs do resolvedor consulta logs do systemd-resolved. ajuda a investigar falhas intermitentes de dns."><td class="num">07</td><td><b>journalctl DNS</b><span>Logs do resolvedor</span></td><td>Consulta logs do systemd-resolved.</td><td>Ajuda a investigar falhas intermitentes de DNS.</td></tr><tr class="cmd-row" data-search="dns e resolução de nomes rndc administração bind controla e consulta status de servidores bind. usado em servidores dns autoritativos ou recursivos com bind."><td class="num">08</td><td><b>rndc</b><span>Administração BIND</span></td><td>Controla e consulta status de servidores BIND.</td><td>Usado em servidores DNS autoritativos ou recursivos com BIND.</td></tr></tbody></table></div>
    </section>
<section class="section" id="portas">
      <div class="section-title"><div><span class="section-kicker">🔌 Tema 05</span><h2>Portas, Sockets e Serviços em Escuta</h2><p>Identificação de portas abertas, processos associados e exposição de serviços.</p></div><button class="copy-section" data-target="code-portas">Copiar bloco</button></div>
      <div class="terminal"><div class="bar"><span></span><span></span><span></span><b>comandos-portas.sh</b></div><pre><code id="code-portas"><span class="sh-comment"># 01. Portas abertas detalhadas - Lista TCP/UDP em escuta, PID, processo, usuário e sockets.</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">ss</span> <span class="sh-flag">-tulpen</span>

<span class="sh-comment"># 02. Conexões estabelecidas - Mostra conexões ativas e destinos remotos.</span>
<span class="sh-cmd">ss</span> <span class="sh-flag">-tn</span> state established
<span class="sh-cmd">ss</span> <span class="sh-flag">-tunap</span>

<span class="sh-comment"># 03. Arquivos e sockets de rede - Relaciona processos com portas e conexões.</span>
<span class="sh-sudo">sudo</span> lsof <span class="sh-flag">-i</span>
<span class="sh-sudo">sudo</span> lsof <span class="sh-flag">-i</span> :443

<span class="sh-comment"># 04. Processo dono de porta - Identifica processo que ocupa porta ou arquivo.</span>
<span class="sh-sudo">sudo</span> fuser <span class="sh-flag">-v</span> 80/tcp
<span class="sh-sudo">sudo</span> fuser <span class="sh-flag">-k</span> 8080/tcp<span class="sh-comment">  # atenção: encerra o processo que usa a porta</span>

<span class="sh-comment"># 05. Estado de serviços - Mostra se um serviço está ativo, falhou ou reiniciando.</span>
<span class="sh-cmd">systemctl</span> <span class="sh-sub">status</span> <span class="sh-cmd">ssh</span>
<span class="sh-cmd">systemctl</span> <span class="sh-sub">status</span> nginx

<span class="sh-comment"># 06. Logs de serviço - Mostra logs recentes de uma unidade systemd.</span>
<span class="sh-cmd">journalctl</span> <span class="sh-flag">-u</span> <span class="sh-cmd">ssh</span> <span class="sh-flag">--since</span> today
<span class="sh-cmd">journalctl</span> <span class="sh-flag">-u</span> nginx <span class="sh-flag">-f</span>

<span class="sh-comment"># 07. Varredura autorizada de portas - Descobre portas abertas em host ou rede sob sua administração.</span>
nmap <span class="sh-flag">-sV</span> 192.168.1.10
nmap <span class="sh-flag">-Pn</span> <span class="sh-flag">-p</span> 1-1000 192.168.1.0/24

<span class="sh-comment"># 08. Monitoramento contínuo - Atualiza lista de sockets periodicamente.</span>
<span class="sh-cmd">watch</span> <span class="sh-flag">-n</span> 1 <span class="sh-str">&quot;ss -tulpen&quot;</span></code></pre></div>
      <div class="details-card"><h3>Mapa rápido de uso</h3><table><thead><tr><th>#</th><th>Comando</th><th>Finalidade</th><th>Aplicação prática</th></tr></thead><tbody><tr class="cmd-row" data-search="portas, sockets e serviços em escuta ss -tulpen portas abertas detalhadas lista tcp/udp em escuta, pid, processo, usuário e sockets. comando essencial para auditoria de superfície de ataque."><td class="num">01</td><td><b>ss -tulpen</b><span>Portas abertas detalhadas</span></td><td>Lista TCP/UDP em escuta, PID, processo, usuário e sockets.</td><td>Comando essencial para auditoria de superfície de ataque.</td></tr><tr class="cmd-row" data-search="portas, sockets e serviços em escuta ss state established conexões estabelecidas mostra conexões ativas e destinos remotos. útil para identificar comunicação inesperada ou troubleshooting de sessão."><td class="num">02</td><td><b>ss state established</b><span>Conexões estabelecidas</span></td><td>Mostra conexões ativas e destinos remotos.</td><td>Útil para identificar comunicação inesperada ou troubleshooting de sessão.</td></tr><tr class="cmd-row" data-search="portas, sockets e serviços em escuta lsof -i arquivos e sockets de rede relaciona processos com portas e conexões. excelente para descobrir qual aplicação usa determinada porta."><td class="num">03</td><td><b>lsof -i</b><span>Arquivos e sockets de rede</span></td><td>Relaciona processos com portas e conexões.</td><td>Excelente para descobrir qual aplicação usa determinada porta.</td></tr><tr class="cmd-row" data-search="portas, sockets e serviços em escuta fuser processo dono de porta identifica processo que ocupa porta ou arquivo. útil quando um serviço não sobe porque a porta já está em uso."><td class="num">04</td><td><b>fuser</b><span>Processo dono de porta</span></td><td>Identifica processo que ocupa porta ou arquivo.</td><td>Útil quando um serviço não sobe porque a porta já está em uso.</td></tr><tr class="cmd-row" data-search="portas, sockets e serviços em escuta systemctl status estado de serviços mostra se um serviço está ativo, falhou ou reiniciando. primeiro passo para diagnosticar serviços de rede."><td class="num">05</td><td><b>systemctl status</b><span>Estado de serviços</span></td><td>Mostra se um serviço está ativo, falhou ou reiniciando.</td><td>Primeiro passo para diagnosticar serviços de rede.</td></tr><tr class="cmd-row" data-search="portas, sockets e serviços em escuta journalctl service logs de serviço mostra logs recentes de uma unidade systemd. use com -f para acompanhamento em tempo real."><td class="num">06</td><td><b>journalctl service</b><span>Logs de serviço</span></td><td>Mostra logs recentes de uma unidade systemd.</td><td>Use com -f para acompanhamento em tempo real.</td></tr><tr class="cmd-row" data-search="portas, sockets e serviços em escuta nmap local varredura autorizada de portas descobre portas abertas em host ou rede sob sua administração. use somente em ambientes próprios ou com autorização."><td class="num">07</td><td><b>nmap local</b><span>Varredura autorizada de portas</span></td><td>Descobre portas abertas em host ou rede sob sua administração.</td><td>Use somente em ambientes próprios ou com autorização.</td></tr><tr class="cmd-row" data-search="portas, sockets e serviços em escuta watch ss monitoramento contínuo atualiza lista de sockets periodicamente. bom para acompanhar abertura/fechamento de conexões durante testes."><td class="num">08</td><td><b>watch ss</b><span>Monitoramento contínuo</span></td><td>Atualiza lista de sockets periodicamente.</td><td>Bom para acompanhar abertura/fechamento de conexões durante testes.</td></tr></tbody></table></div>
    </section>
<section class="section" id="firewall">
      <div class="section-title"><div><span class="section-kicker">🧱 Tema 06</span><h2>Firewall, NAT e Controle de Tráfego</h2><p>Comandos para visualizar e aplicar regras com nftables, iptables, UFW e firewalld.</p></div><button class="copy-section" data-target="code-firewall">Copiar bloco</button></div>
      <div class="terminal"><div class="bar"><span></span><span></span><span></span><b>comandos-firewall.sh</b></div><pre><code id="code-firewall"><span class="sh-comment"># 01. Visualizar nftables - Mostra todas as tabelas, cadeias e regras nftables.</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">nft</span> <span class="sh-sub">list</span> ruleset

<span class="sh-comment"># 02. Adicionar regra nftables - Exemplo de liberação de SSH na cadeia input.</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">nft</span> <span class="sh-sub">add</span> rule inet filter input tcp dport 22 accept

<span class="sh-comment"># 03. Visualizar iptables - Lista regras, contadores e políticas das cadeias.</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">iptables</span> <span class="sh-flag">-L</span> <span class="sh-flag">-n</span> <span class="sh-flag">-v</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">iptables</span> <span class="sh-flag">-t</span> nat <span class="sh-flag">-L</span> <span class="sh-flag">-n</span> <span class="sh-flag">-v</span>

<span class="sh-comment"># 04. Masquerade para saída - Permite que uma rede interna saia pela interface externa.</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">iptables</span> <span class="sh-flag">-t</span> nat <span class="sh-flag">-A</span> POSTROUTING <span class="sh-flag">-o</span> eth0 <span class="sh-flag">-j</span> MASQUERADE

<span class="sh-comment"># 05. Firewall simplificado - Mostra estado e regras UFW em Ubuntu e derivados.</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">ufw</span> <span class="sh-sub">status</span> verbose
<span class="sh-sudo">sudo</span> <span class="sh-cmd">ufw</span> allow 22/tcp
<span class="sh-sudo">sudo</span> <span class="sh-cmd">ufw</span> <span class="sh-sub">enable</span>

<span class="sh-comment"># 06. Administração firewalld - Gerencia zonas e serviços em Red Hat, Fedora e derivados.</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">firewall-cmd</span> <span class="sh-flag">--state</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">firewall-cmd</span> <span class="sh-flag">--list-all</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">firewall-cmd</span> <span class="sh-flag">--add-service</span>=https <span class="sh-flag">--permanent</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">firewall-cmd</span> <span class="sh-flag">--reload</span>

<span class="sh-comment"># 07. Controle de tráfego - Mostra filas, disciplinas e limitação de banda.</span>
tc qdisc <span class="sh-sub">show</span> dev eth0
<span class="sh-sudo">sudo</span> tc qdisc <span class="sh-sub">add</span> dev eth0 root netem delay 50ms

<span class="sh-comment"># 08. Tabela de conexões - Mostra conexões rastreadas pelo kernel.</span>
<span class="sh-sudo">sudo</span> conntrack <span class="sh-flag">-L</span>
<span class="sh-sudo">sudo</span> conntrack <span class="sh-flag">-S</span></code></pre></div>
      <div class="details-card"><h3>Mapa rápido de uso</h3><table><thead><tr><th>#</th><th>Comando</th><th>Finalidade</th><th>Aplicação prática</th></tr></thead><tbody><tr class="cmd-row" data-search="firewall, nat e controle de tráfego nft list ruleset visualizar nftables mostra todas as tabelas, cadeias e regras nftables. nftables é o framework moderno em muitas distribuições linux."><td class="num">01</td><td><b>nft list ruleset</b><span>Visualizar nftables</span></td><td>Mostra todas as tabelas, cadeias e regras nftables.</td><td>nftables é o framework moderno em muitas distribuições Linux.</td></tr><tr class="cmd-row" data-search="firewall, nat e controle de tráfego nft add rule adicionar regra nftables exemplo de liberação de ssh na cadeia input. adapte à política de sua distribuição antes de aplicar."><td class="num">02</td><td><b>nft add rule</b><span>Adicionar regra nftables</span></td><td>Exemplo de liberação de SSH na cadeia input.</td><td>Adapte à política de sua distribuição antes de aplicar.</td></tr><tr class="cmd-row" data-search="firewall, nat e controle de tráfego iptables -l visualizar iptables lista regras, contadores e políticas das cadeias. ainda muito encontrado em servidores e appliances antigos."><td class="num">03</td><td><b>iptables -L</b><span>Visualizar iptables</span></td><td>Lista regras, contadores e políticas das cadeias.</td><td>Ainda muito encontrado em servidores e appliances antigos.</td></tr><tr class="cmd-row" data-search="firewall, nat e controle de tráfego iptables nat masquerade para saída permite que uma rede interna saia pela interface externa. comum em laboratórios de roteador linux."><td class="num">04</td><td><b>iptables NAT</b><span>Masquerade para saída</span></td><td>Permite que uma rede interna saia pela interface externa.</td><td>Comum em laboratórios de roteador Linux.</td></tr><tr class="cmd-row" data-search="firewall, nat e controle de tráfego ufw status firewall simplificado mostra estado e regras ufw em ubuntu e derivados. interface amigável para servidores simples."><td class="num">05</td><td><b>ufw status</b><span>Firewall simplificado</span></td><td>Mostra estado e regras UFW em Ubuntu e derivados.</td><td>Interface amigável para servidores simples.</td></tr><tr class="cmd-row" data-search="firewall, nat e controle de tráfego firewall-cmd administração firewalld gerencia zonas e serviços em red hat, fedora e derivados. use --permanent para persistir após reload."><td class="num">06</td><td><b>firewall-cmd</b><span>Administração firewalld</span></td><td>Gerencia zonas e serviços em Red Hat, Fedora e derivados.</td><td>Use --permanent para persistir após reload.</td></tr><tr class="cmd-row" data-search="firewall, nat e controle de tráfego tc qdisc controle de tráfego mostra filas, disciplinas e limitação de banda. útil para qos, simulação de latência e laboratórios."><td class="num">07</td><td><b>tc qdisc</b><span>Controle de tráfego</span></td><td>Mostra filas, disciplinas e limitação de banda.</td><td>Útil para QoS, simulação de latência e laboratórios.</td></tr><tr class="cmd-row" data-search="firewall, nat e controle de tráfego conntrack tabela de conexões mostra conexões rastreadas pelo kernel. importante em firewalls stateful e diagnóstico de nat."><td class="num">08</td><td><b>conntrack</b><span>Tabela de conexões</span></td><td>Mostra conexões rastreadas pelo kernel.</td><td>Importante em firewalls stateful e diagnóstico de NAT.</td></tr></tbody></table></div>
    </section>
<section class="section" id="captura">
      <div class="section-title"><div><span class="section-kicker">📦 Tema 07</span><h2>Captura e Análise de Pacotes</h2><p>Comandos para inspeção de tráfego, criação de arquivos PCAP e análise de protocolos.</p></div><button class="copy-section" data-target="code-captura">Copiar bloco</button></div>
      <div class="terminal"><div class="bar"><span></span><span></span><span></span><b>comandos-captura.sh</b></div><pre><code id="code-captura"><span class="sh-comment"># 01. Captura em interface - Captura pacotes com endereços e portas numéricos.</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">tcpdump</span> <span class="sh-flag">-i</span> eth0 <span class="sh-flag">-nn</span>

<span class="sh-comment"># 02. Gravar captura - Salva tráfego para análise posterior no Wireshark.</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">tcpdump</span> <span class="sh-flag">-i</span> any <span class="sh-flag">-s</span> 0 <span class="sh-flag">-w</span> captura.pcap

<span class="sh-comment"># 03. Filtrar por host, porta e protocolo - Captura apenas tráfego relevante para investigação.</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">tcpdump</span> <span class="sh-flag">-i</span> any <span class="sh-cmd">host</span> 192.168.1.10
<span class="sh-sudo">sudo</span> <span class="sh-cmd">tcpdump</span> <span class="sh-flag">-i</span> any tcp port 443
<span class="sh-sudo">sudo</span> <span class="sh-cmd">tcpdump</span> <span class="sh-flag">-i</span> any udp port 53

<span class="sh-comment"># 04. Captura com rotação por tempo - Gera arquivos sucessivos, útil em monitoramento temporário.</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">tcpdump</span> <span class="sh-flag">-i</span> eth0 <span class="sh-flag">-w</span> capture-%Y%m%d%H%M%S.pcap <span class="sh-flag">-G</span> 3600 <span class="sh-flag">-W</span> 24

<span class="sh-comment"># 05. Wireshark em linha de comando - Analisa PCAP e extrai campos específicos.</span>
<span class="sh-cmd">tshark</span> <span class="sh-flag">-r</span> captura.pcap <span class="sh-flag">-q</span> <span class="sh-flag">-z</span> io,phs
<span class="sh-cmd">tshark</span> <span class="sh-flag">-r</span> captura.pcap <span class="sh-flag">-Y</span> dns

<span class="sh-comment"># 06. Grep para tráfego - Procura padrões textuais em pacotes.</span>
<span class="sh-sudo">sudo</span> ngrep <span class="sh-flag">-d</span> any <span class="sh-str">&quot;Host:&quot;</span> tcp port 80

<span class="sh-comment"># 07. Tráfego por par de hosts - Mostra consumo de banda em tempo real por origem/destino.</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">iftop</span> <span class="sh-flag">-i</span> eth0

<span class="sh-comment"># 08. Uso de banda por interface - Visualiza entrada e saída de tráfego em tempo real.</span>
nload eth0</code></pre></div>
      <div class="details-card"><h3>Mapa rápido de uso</h3><table><thead><tr><th>#</th><th>Comando</th><th>Finalidade</th><th>Aplicação prática</th></tr></thead><tbody><tr class="cmd-row" data-search="captura e análise de pacotes tcpdump básico captura em interface captura pacotes com endereços e portas numéricos. use filtros para reduzir volume e proteger dados sensíveis."><td class="num">01</td><td><b>tcpdump básico</b><span>Captura em interface</span></td><td>Captura pacotes com endereços e portas numéricos.</td><td>Use filtros para reduzir volume e proteger dados sensíveis.</td></tr><tr class="cmd-row" data-search="captura e análise de pacotes tcpdump salvar pcap gravar captura salva tráfego para análise posterior no wireshark. evite capturas longas sem rotação para não encher disco."><td class="num">02</td><td><b>tcpdump salvar PCAP</b><span>Gravar captura</span></td><td>Salva tráfego para análise posterior no Wireshark.</td><td>Evite capturas longas sem rotação para não encher disco.</td></tr><tr class="cmd-row" data-search="captura e análise de pacotes tcpdump filtros filtrar por host, porta e protocolo captura apenas tráfego relevante para investigação. reduz ruído e melhora foco da análise."><td class="num">03</td><td><b>tcpdump filtros</b><span>Filtrar por host, porta e protocolo</span></td><td>Captura apenas tráfego relevante para investigação.</td><td>Reduz ruído e melhora foco da análise.</td></tr><tr class="cmd-row" data-search="captura e análise de pacotes tcpdump rotação captura com rotação por tempo gera arquivos sucessivos, útil em monitoramento temporário. combine com diretório dedicado e compressão."><td class="num">04</td><td><b>tcpdump rotação</b><span>Captura com rotação por tempo</span></td><td>Gera arquivos sucessivos, útil em monitoramento temporário.</td><td>Combine com diretório dedicado e compressão.</td></tr><tr class="cmd-row" data-search="captura e análise de pacotes tshark wireshark em linha de comando analisa pcap e extrai campos específicos. ótimo para relatórios e automação de análise."><td class="num">05</td><td><b>tshark</b><span>Wireshark em linha de comando</span></td><td>Analisa PCAP e extrai campos específicos.</td><td>Ótimo para relatórios e automação de análise.</td></tr><tr class="cmd-row" data-search="captura e análise de pacotes ngrep grep para tráfego procura padrões textuais em pacotes. útil para protocolos em texto claro em laboratório."><td class="num">06</td><td><b>ngrep</b><span>Grep para tráfego</span></td><td>Procura padrões textuais em pacotes.</td><td>Útil para protocolos em texto claro em laboratório.</td></tr><tr class="cmd-row" data-search="captura e análise de pacotes iftop tráfego por par de hosts mostra consumo de banda em tempo real por origem/destino. ajuda a localizar quem está consumindo link."><td class="num">07</td><td><b>iftop</b><span>Tráfego por par de hosts</span></td><td>Mostra consumo de banda em tempo real por origem/destino.</td><td>Ajuda a localizar quem está consumindo link.</td></tr><tr class="cmd-row" data-search="captura e análise de pacotes nload uso de banda por interface visualiza entrada e saída de tráfego em tempo real. ferramenta simples para monitoramento visual rápido."><td class="num">08</td><td><b>nload</b><span>Uso de banda por interface</span></td><td>Visualiza entrada e saída de tráfego em tempo real.</td><td>Ferramenta simples para monitoramento visual rápido.</td></tr></tbody></table></div>
    </section>
<section class="section" id="switching">
      <div class="section-title"><div><span class="section-kicker">🖧 Tema 08</span><h2>Bridge, VLAN e Switching no Linux</h2><p>Administração de bridges, VLANs e enlaces virtuais em servidores, labs e virtualização.</p></div><button class="copy-section" data-target="code-switching">Copiar bloco</button></div>
      <div class="terminal"><div class="bar"><span></span><span></span><span></span><b>comandos-switching.sh</b></div><pre><code id="code-switching"><span class="sh-comment"># 01. Estado de bridge - Mostra portas associadas a bridges Linux.</span>
<span class="sh-cmd">bridge</span> <span class="sh-sub">link</span> <span class="sh-sub">show</span>
<span class="sh-cmd">bridge</span> vlan <span class="sh-sub">show</span>

<span class="sh-comment"># 02. Criar bridge - Cria bridge virtual e adiciona interface física.</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">ip</span> <span class="sh-sub">link</span> <span class="sh-sub">add</span> br0 type <span class="sh-cmd">bridge</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">ip</span> <span class="sh-sub">link</span> <span class="sh-sub">set</span> eth0 master br0
<span class="sh-sudo">sudo</span> <span class="sh-cmd">ip</span> <span class="sh-sub">link</span> <span class="sh-sub">set</span> br0 <span class="sh-sub">up</span>

<span class="sh-comment"># 03. Criar subinterface VLAN - Cria interface VLAN 802.1Q no Linux.</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">ip</span> <span class="sh-sub">link</span> <span class="sh-sub">add</span> <span class="sh-sub">link</span> eth0 name eth0.10 type vlan id 10
<span class="sh-sudo">sudo</span> <span class="sh-cmd">ip</span> <span class="sh-sub">addr</span> <span class="sh-sub">add</span> 192.168.10.2/24 dev eth0.10
<span class="sh-sudo">sudo</span> <span class="sh-cmd">ip</span> <span class="sh-sub">link</span> <span class="sh-sub">set</span> eth0.10 <span class="sh-sub">up</span>

<span class="sh-comment"># 04. Bridge em sistemas antigos - Ferramenta legada para gerenciar bridges.</span>
<span class="sh-cmd">brctl</span> <span class="sh-sub">show</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">brctl</span> addbr br0

<span class="sh-comment"># 05. Descoberta LLDP - Mostra switch, porta e vizinhos conectados.</span>
<span class="sh-sudo">sudo</span> lldpcli <span class="sh-sub">show</span> neighbors
<span class="sh-sudo">sudo</span> lldpcli <span class="sh-sub">show</span> neighbors details

<span class="sh-comment"># 06. Namespaces de rede - Cria ambientes de rede isolados para laboratório.</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">ip</span> netns <span class="sh-sub">add</span> host1
<span class="sh-sudo">sudo</span> <span class="sh-cmd">ip</span> netns exec host1 <span class="sh-cmd">ip</span> <span class="sh-sub">addr</span>

<span class="sh-comment"># 07. Par virtual Ethernet - Conecta namespaces, containers ou bridges.</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">ip</span> <span class="sh-sub">link</span> <span class="sh-sub">add</span> veth0 type veth peer name veth1
<span class="sh-sudo">sudo</span> <span class="sh-cmd">ip</span> <span class="sh-sub">link</span> <span class="sh-sub">set</span> veth1 netns host1

<span class="sh-comment"># 08. Open vSwitch - Gerencia switches virtuais avançados.</span>
<span class="sh-sudo">sudo</span> ovs-vsctl <span class="sh-sub">show</span>
<span class="sh-sudo">sudo</span> ovs-vsctl add-br br-lab
<span class="sh-sudo">sudo</span> ovs-vsctl add-port br-lab eth1</code></pre></div>
      <div class="details-card"><h3>Mapa rápido de uso</h3><table><thead><tr><th>#</th><th>Comando</th><th>Finalidade</th><th>Aplicação prática</th></tr></thead><tbody><tr class="cmd-row" data-search="bridge, vlan e switching no linux bridge link estado de bridge mostra portas associadas a bridges linux. comum em kvm, containers e laboratórios de redes."><td class="num">01</td><td><b>bridge link</b><span>Estado de bridge</span></td><td>Mostra portas associadas a bridges Linux.</td><td>Comum em KVM, containers e laboratórios de redes.</td></tr><tr class="cmd-row" data-search="bridge, vlan e switching no linux ip link add bridge criar bridge cria bridge virtual e adiciona interface física. cuidado para não perder acesso remoto ao mover interface."><td class="num">02</td><td><b>ip link add bridge</b><span>Criar bridge</span></td><td>Cria bridge virtual e adiciona interface física.</td><td>Cuidado para não perder acesso remoto ao mover interface.</td></tr><tr class="cmd-row" data-search="bridge, vlan e switching no linux ip link vlan criar subinterface vlan cria interface vlan 802.1q no linux. use quando o servidor recebe trunk de switch."><td class="num">03</td><td><b>ip link vlan</b><span>Criar subinterface VLAN</span></td><td>Cria interface VLAN 802.1Q no Linux.</td><td>Use quando o servidor recebe trunk de switch.</td></tr><tr class="cmd-row" data-search="bridge, vlan e switching no linux brctl legado bridge em sistemas antigos ferramenta legada para gerenciar bridges. prefira bridge/ip em sistemas modernos."><td class="num">04</td><td><b>brctl legado</b><span>Bridge em sistemas antigos</span></td><td>Ferramenta legada para gerenciar bridges.</td><td>Prefira bridge/ip em sistemas modernos.</td></tr><tr class="cmd-row" data-search="bridge, vlan e switching no linux lldpcli descoberta lldp mostra switch, porta e vizinhos conectados. excelente para documentação física e troubleshooting de cabeamento."><td class="num">05</td><td><b>lldpcli</b><span>Descoberta LLDP</span></td><td>Mostra switch, porta e vizinhos conectados.</td><td>Excelente para documentação física e troubleshooting de cabeamento.</td></tr><tr class="cmd-row" data-search="bridge, vlan e switching no linux ip netns namespaces de rede cria ambientes de rede isolados para laboratório. base para simular hosts, roteadores e topologias."><td class="num">06</td><td><b>ip netns</b><span>Namespaces de rede</span></td><td>Cria ambientes de rede isolados para laboratório.</td><td>Base para simular hosts, roteadores e topologias.</td></tr><tr class="cmd-row" data-search="bridge, vlan e switching no linux veth pair par virtual ethernet conecta namespaces, containers ou bridges. muito usado em virtualização e simulação de redes."><td class="num">07</td><td><b>veth pair</b><span>Par virtual Ethernet</span></td><td>Conecta namespaces, containers ou bridges.</td><td>Muito usado em virtualização e simulação de redes.</td></tr><tr class="cmd-row" data-search="bridge, vlan e switching no linux ovs-vsctl open vswitch gerencia switches virtuais avançados. útil em sdn, mininet, openstack e laboratórios."><td class="num">08</td><td><b>ovs-vsctl</b><span>Open vSwitch</span></td><td>Gerencia switches virtuais avançados.</td><td>Útil em SDN, Mininet, OpenStack e laboratórios.</td></tr></tbody></table></div>
    </section>
<section class="section" id="wifi">
      <div class="section-title"><div><span class="section-kicker">📶 Tema 09</span><h2>Wi-Fi e Interfaces Sem Fio</h2><p>Comandos para diagnosticar adaptadores, redes disponíveis, potência e conexão sem fio.</p></div><button class="copy-section" data-target="code-wifi">Copiar bloco</button></div>
      <div class="terminal"><div class="bar"><span></span><span></span><span></span><b>comandos-wifi.sh</b></div><pre><code id="code-wifi"><span class="sh-comment"># 01. Interfaces Wi-Fi - Lista interfaces sem fio reconhecidas.</span>
<span class="sh-cmd">iw</span> dev

<span class="sh-comment"># 02. Varredura de redes - Mostra SSIDs, BSSIDs, canais, sinal e segurança.</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">iw</span> dev wlan0 <span class="sh-sub">scan</span><span class="sh-pipe"> | </span>less

<span class="sh-comment"># 03. Redes Wi-Fi via NetworkManager - Lista redes e permite conexão por perfil.</span>
<span class="sh-cmd">nmcli</span> <span class="sh-sub">device</span> wifi <span class="sh-sub">list</span>
<span class="sh-cmd">nmcli</span> <span class="sh-sub">device</span> wifi <span class="sh-sub">connect</span> <span class="sh-str">&quot;SSID&quot;</span> password <span class="sh-str">&quot;senha&quot;</span>

<span class="sh-comment"># 04. Estado Wi-Fi legado - Mostra parâmetros sem fio em sistemas antigos.</span>
<span class="sh-cmd">iwconfig</span> wlan0

<span class="sh-comment"># 05. Bloqueios de rádio - Verifica se Wi-Fi/Bluetooth estão bloqueados por software ou hardware.</span>
<span class="sh-cmd">rfkill</span> <span class="sh-sub">list</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">rfkill</span> unblock wifi

<span class="sh-comment"># 06. Monitor Wi-Fi interativo - Exibe qualidade, sinal, ruído e estatísticas.</span>
wavemon

<span class="sh-comment"># 07. Ponto de acesso Linux - Verifica logs e estado do hostapd.</span>
<span class="sh-cmd">systemctl</span> <span class="sh-sub">status</span> hostapd
<span class="sh-cmd">journalctl</span> <span class="sh-flag">-u</span> hostapd <span class="sh-flag">-f</span>

<span class="sh-comment"># 08. Domínio regulatório - Mostra ou define país/região para canais permitidos.</span>
<span class="sh-cmd">iw</span> reg <span class="sh-sub">get</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">iw</span> reg <span class="sh-sub">set</span> BR</code></pre></div>
      <div class="details-card"><h3>Mapa rápido de uso</h3><table><thead><tr><th>#</th><th>Comando</th><th>Finalidade</th><th>Aplicação prática</th></tr></thead><tbody><tr class="cmd-row" data-search="wi-fi e interfaces sem fio iw dev interfaces wi-fi lista interfaces sem fio reconhecidas. substitui parte das funções antigas do iwconfig."><td class="num">01</td><td><b>iw dev</b><span>Interfaces Wi-Fi</span></td><td>Lista interfaces sem fio reconhecidas.</td><td>Substitui parte das funções antigas do iwconfig.</td></tr><tr class="cmd-row" data-search="wi-fi e interfaces sem fio iw scan varredura de redes mostra ssids, bssids, canais, sinal e segurança. pode exigir privilégios administrativos."><td class="num">02</td><td><b>iw scan</b><span>Varredura de redes</span></td><td>Mostra SSIDs, BSSIDs, canais, sinal e segurança.</td><td>Pode exigir privilégios administrativos.</td></tr><tr class="cmd-row" data-search="wi-fi e interfaces sem fio nmcli wifi redes wi-fi via networkmanager lista redes e permite conexão por perfil. prático em notebooks e laboratórios."><td class="num">03</td><td><b>nmcli wifi</b><span>Redes Wi-Fi via NetworkManager</span></td><td>Lista redes e permite conexão por perfil.</td><td>Prático em notebooks e laboratórios.</td></tr><tr class="cmd-row" data-search="wi-fi e interfaces sem fio iwconfig legado estado wi-fi legado mostra parâmetros sem fio em sistemas antigos. prefira iw em distribuições modernas."><td class="num">04</td><td><b>iwconfig legado</b><span>Estado Wi-Fi legado</span></td><td>Mostra parâmetros sem fio em sistemas antigos.</td><td>Prefira iw em distribuições modernas.</td></tr><tr class="cmd-row" data-search="wi-fi e interfaces sem fio rfkill bloqueios de rádio verifica se wi-fi/bluetooth estão bloqueados por software ou hardware. muito útil quando a interface não aparece ativa."><td class="num">05</td><td><b>rfkill</b><span>Bloqueios de rádio</span></td><td>Verifica se Wi-Fi/Bluetooth estão bloqueados por software ou hardware.</td><td>Muito útil quando a interface não aparece ativa.</td></tr><tr class="cmd-row" data-search="wi-fi e interfaces sem fio wavemon monitor wi-fi interativo exibe qualidade, sinal, ruído e estatísticas. ferramenta visual para diagnóstico de cobertura."><td class="num">06</td><td><b>wavemon</b><span>Monitor Wi-Fi interativo</span></td><td>Exibe qualidade, sinal, ruído e estatísticas.</td><td>Ferramenta visual para diagnóstico de cobertura.</td></tr><tr class="cmd-row" data-search="wi-fi e interfaces sem fio hostapd status ponto de acesso linux verifica logs e estado do hostapd. usado quando linux atua como ap."><td class="num">07</td><td><b>hostapd status</b><span>Ponto de acesso Linux</span></td><td>Verifica logs e estado do hostapd.</td><td>Usado quando Linux atua como AP.</td></tr><tr class="cmd-row" data-search="wi-fi e interfaces sem fio iw reg domínio regulatório mostra ou define país/região para canais permitidos. configure corretamente para cumprir limites regulatórios."><td class="num">08</td><td><b>iw reg</b><span>Domínio regulatório</span></td><td>Mostra ou define país/região para canais permitidos.</td><td>Configure corretamente para cumprir limites regulatórios.</td></tr></tbody></table></div>
    </section>
<section class="section" id="servicos">
      <div class="section-title"><div><span class="section-kicker">🧰 Tema 10</span><h2>Serviços de Rede: SSH, DHCP, Web e NTP</h2><p>Administração e diagnóstico de serviços comuns de infraestrutura.</p></div><button class="copy-section" data-target="code-servicos">Copiar bloco</button></div>
      <div class="terminal"><div class="bar"><span></span><span></span><span></span><b>comandos-servicos.sh</b></div><pre><code id="code-servicos"><span class="sh-comment"># 01. Configuração efetiva do SSH - Mostra parâmetros finais do servidor SSH.</span>
<span class="sh-sudo">sudo</span> sshd <span class="sh-flag">-T</span><span class="sh-pipe"> | </span><span class="sh-cmd">grep</span> <span class="sh-flag">-E</span> <span class="sh-str">&quot;permitrootlogin|passwordauthentication|pubkeyauthentication&quot;</span>

<span class="sh-comment"># 02. Diagnóstico de cliente SSH - Mostra detalhes de autenticação, chave e negociação.</span>
<span class="sh-cmd">ssh</span> <span class="sh-flag">-vvv</span> usuario@192.168.1.10

<span class="sh-comment"># 03. Cópia remota de arquivos - Transfere arquivos entre hosts por SSH.</span>
<span class="sh-cmd">scp</span> arquivo.txt usuario@servidor:/tmp/
rsync <span class="sh-flag">-avz</span> ./dados/ usuario@servidor:/backup/dados/

<span class="sh-comment"># 04. Cliente DHCP - Libera (-r) e solicita de novo o endereço IP. Em acesso remoto, -r derruba a conexão.</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">dhclient</span> <span class="sh-flag">-r</span> eth0
<span class="sh-sudo">sudo</span> <span class="sh-cmd">dhclient</span> <span class="sh-flag">-v</span> eth0
<span class="sh-comment"># Sem dhclient instalado: use o gerenciador de rede do sistema.</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">nmcli</span> device reapply eth0<span class="sh-comment">    # NetworkManager</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">networkctl</span> renew eth0<span class="sh-comment">       # systemd-networkd</span>

<span class="sh-comment"># 05. Logs de DHCP client/server - Localiza eventos de concessão, renovação e falha.</span>
<span class="sh-cmd">journalctl</span> <span class="sh-flag">-u</span> NetworkManager <span class="sh-flag">--since</span> today<span class="sh-pipe"> | </span><span class="sh-cmd">grep</span> <span class="sh-flag">-i</span> dhcp
<span class="sh-cmd">journalctl</span> <span class="sh-flag">-u</span> isc-dhcp-server <span class="sh-flag">-f</span>

<span class="sh-comment"># 06. Serviços Web - Verifica estado dos principais servidores web.</span>
<span class="sh-cmd">systemctl</span> <span class="sh-sub">status</span> nginx
<span class="sh-cmd">systemctl</span> <span class="sh-sub">status</span> apache2
<span class="sh-sudo">sudo</span> nginx <span class="sh-flag">-t</span>
<span class="sh-sudo">sudo</span> apachectl configtest

<span class="sh-comment"># 07. NTP/tempo - Mostra sincronização de tempo via chrony.</span>
chronyc tracking
chronyc sources <span class="sh-flag">-v</span>

<span class="sh-comment"># 08. Data, hora e NTP - Mostra fuso, horário e sincronização.</span>
timedatectl <span class="sh-sub">status</span>
<span class="sh-sudo">sudo</span> timedatectl set-ntp true</code></pre></div>
      <div class="details-card"><h3>Mapa rápido de uso</h3><table><thead><tr><th>#</th><th>Comando</th><th>Finalidade</th><th>Aplicação prática</th></tr></thead><tbody><tr class="cmd-row" data-search="serviços de rede: ssh, dhcp, web e ntp sshd -t configuração efetiva do ssh mostra parâmetros finais do servidor ssh. útil para validar endurecimento e autenticação."><td class="num">01</td><td><b>sshd -T</b><span>Configuração efetiva do SSH</span></td><td>Mostra parâmetros finais do servidor SSH.</td><td>Útil para validar endurecimento e autenticação.</td></tr><tr class="cmd-row" data-search="serviços de rede: ssh, dhcp, web e ntp ssh verbose diagnóstico de cliente ssh mostra detalhes de autenticação, chave e negociação. use para investigar falhas de login e troca de chaves."><td class="num">02</td><td><b>ssh verbose</b><span>Diagnóstico de cliente SSH</span></td><td>Mostra detalhes de autenticação, chave e negociação.</td><td>Use para investigar falhas de login e troca de chaves.</td></tr><tr class="cmd-row" data-search="serviços de rede: ssh, dhcp, web e ntp scp / rsync cópia remota de arquivos transfere arquivos entre hosts por ssh. rsync é melhor para sincronização incremental."><td class="num">03</td><td><b>scp / rsync</b><span>Cópia remota de arquivos</span></td><td>Transfere arquivos entre hosts por SSH.</td><td>rsync é melhor para sincronização incremental.</td></tr><tr class="cmd-row" data-search="serviços de rede: ssh, dhcp, web e ntp dhclient cliente dhcp solicita ou renova endereço ip por dhcp. útil quando a interface não recebeu ip automaticamente."><td class="num">04</td><td><b>dhclient</b><span>Cliente DHCP</span></td><td>Solicita ou renova endereço IP por DHCP.</td><td>Útil quando a interface não recebeu IP automaticamente.</td></tr><tr class="cmd-row" data-search="serviços de rede: ssh, dhcp, web e ntp journalctl dhcp logs de dhcp client/server localiza eventos de concessão, renovação e falha. o nome do serviço varia por distribuição."><td class="num">05</td><td><b>journalctl DHCP</b><span>Logs de DHCP client/server</span></td><td>Localiza eventos de concessão, renovação e falha.</td><td>O nome do serviço varia por distribuição.</td></tr><tr class="cmd-row" data-search="serviços de rede: ssh, dhcp, web e ntp nginx/apache status serviços web verifica estado dos principais servidores web. use com curl para validar aplicação e porta."><td class="num">06</td><td><b>nginx/apache status</b><span>Serviços Web</span></td><td>Verifica estado dos principais servidores web.</td><td>Use com curl para validar aplicação e porta.</td></tr><tr class="cmd-row" data-search="serviços de rede: ssh, dhcp, web e ntp chronyc ntp/tempo mostra sincronização de tempo via chrony. tempo correto é essencial para logs, tls, kerberos e auditoria."><td class="num">07</td><td><b>chronyc</b><span>NTP/tempo</span></td><td>Mostra sincronização de tempo via chrony.</td><td>Tempo correto é essencial para logs, TLS, Kerberos e auditoria.</td></tr><tr class="cmd-row" data-search="serviços de rede: ssh, dhcp, web e ntp timedatectl data, hora e ntp mostra fuso, horário e sincronização. primeiro comando para validar relógio do sistema."><td class="num">08</td><td><b>timedatectl</b><span>Data, hora e NTP</span></td><td>Mostra fuso, horário e sincronização.</td><td>Primeiro comando para validar relógio do sistema.</td></tr></tbody></table></div>
    </section>
<section class="section" id="monitoramento">
      <div class="section-title"><div><span class="section-kicker">📊 Tema 11</span><h2>Monitoramento, Performance e Capacidade</h2><p>Comandos para acompanhar CPU, memória, disco, I/O e tráfego de rede.</p></div><button class="copy-section" data-target="code-monitoramento">Copiar bloco</button></div>
      <div class="terminal"><div class="bar"><span></span><span></span><span></span><b>comandos-monitoramento.sh</b></div><pre><code id="code-monitoramento"><span class="sh-comment"># 01. Processos em tempo real - Mostra consumo de CPU, memória e carga.</span>
top
htop

<span class="sh-comment"># 02. Memória RAM - Exibe memória livre, usada, buffers e cache.</span>
free <span class="sh-flag">-h</span>

<span class="sh-comment"># 03. Uso de disco - df mostra uso de filesystems; du mostra uso por diretório.</span>
df <span class="sh-flag">-h</span>
du <span class="sh-flag">-sh</span> /var/log/*<span class="sh-pipe"> | </span>sort <span class="sh-flag">-h</span>

<span class="sh-comment"># 04. I/O de disco - Mostra utilização e espera de dispositivos de bloco.</span>
iostat <span class="sh-flag">-xz</span> 1 5

<span class="sh-comment"># 05. Visão geral do sistema - Exibe processos, memória, swap, I/O e CPU.</span>
vmstat 1 10

<span class="sh-comment"># 06. Histórico de performance - Coleta e consulta métricas de CPU, memória, disco e rede.</span>
sar <span class="sh-flag">-n</span> DEV 1 5
sar <span class="sh-flag">-u</span> <span class="sh-flag">-r</span> <span class="sh-flag">-d</span> 1 5

<span class="sh-comment"># 07. Tráfego por processo - Mostra quais processos consomem rede.</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">nethogs</span> eth0

<span class="sh-comment"># 08. Monitor de banda - Interface visual para tráfego por interface.</span>
bmon</code></pre></div>
      <div class="details-card"><h3>Mapa rápido de uso</h3><table><thead><tr><th>#</th><th>Comando</th><th>Finalidade</th><th>Aplicação prática</th></tr></thead><tbody><tr class="cmd-row" data-search="monitoramento, performance e capacidade top / htop processos em tempo real mostra consumo de cpu, memória e carga. htop é mais amigável, mas pode não vir instalado."><td class="num">01</td><td><b>top / htop</b><span>Processos em tempo real</span></td><td>Mostra consumo de CPU, memória e carga.</td><td>htop é mais amigável, mas pode não vir instalado.</td></tr><tr class="cmd-row" data-search="monitoramento, performance e capacidade free memória ram exibe memória livre, usada, buffers e cache. use -h para formato legível."><td class="num">02</td><td><b>free</b><span>Memória RAM</span></td><td>Exibe memória livre, usada, buffers e cache.</td><td>Use -h para formato legível.</td></tr><tr class="cmd-row" data-search="monitoramento, performance e capacidade df / du uso de disco df mostra uso de filesystems; du mostra uso por diretório. essencial para evitar queda de serviços por disco cheio."><td class="num">03</td><td><b>df / du</b><span>Uso de disco</span></td><td>df mostra uso de filesystems; du mostra uso por diretório.</td><td>Essencial para evitar queda de serviços por disco cheio.</td></tr><tr class="cmd-row" data-search="monitoramento, performance e capacidade iostat i/o de disco mostra utilização e espera de dispositivos de bloco. ajuda a detectar gargalos de armazenamento."><td class="num">04</td><td><b>iostat</b><span>I/O de disco</span></td><td>Mostra utilização e espera de dispositivos de bloco.</td><td>Ajuda a detectar gargalos de armazenamento.</td></tr><tr class="cmd-row" data-search="monitoramento, performance e capacidade vmstat visão geral do sistema exibe processos, memória, swap, i/o e cpu. bom para diagnóstico rápido de saturação."><td class="num">05</td><td><b>vmstat</b><span>Visão geral do sistema</span></td><td>Exibe processos, memória, swap, I/O e CPU.</td><td>Bom para diagnóstico rápido de saturação.</td></tr><tr class="cmd-row" data-search="monitoramento, performance e capacidade sar histórico de performance coleta e consulta métricas de cpu, memória, disco e rede. depende do pacote sysstat."><td class="num">06</td><td><b>sar</b><span>Histórico de performance</span></td><td>Coleta e consulta métricas de CPU, memória, disco e rede.</td><td>Depende do pacote sysstat.</td></tr><tr class="cmd-row" data-search="monitoramento, performance e capacidade nethogs tráfego por processo mostra quais processos consomem rede. muito útil para localizar consumo anormal de banda."><td class="num">07</td><td><b>nethogs</b><span>Tráfego por processo</span></td><td>Mostra quais processos consomem rede.</td><td>Muito útil para localizar consumo anormal de banda.</td></tr><tr class="cmd-row" data-search="monitoramento, performance e capacidade bmon monitor de banda interface visual para tráfego por interface. boa opção para acompanhamento em terminal."><td class="num">08</td><td><b>bmon</b><span>Monitor de banda</span></td><td>Interface visual para tráfego por interface.</td><td>Boa opção para acompanhamento em terminal.</td></tr></tbody></table></div>
    </section>
<section class="section" id="logs">
      <div class="section-title"><div><span class="section-kicker">📜 Tema 12</span><h2>Logs e Auditoria Operacional</h2><p>Consulta e filtragem de logs de sistema, autenticação, kernel e serviços.</p></div><button class="copy-section" data-target="code-logs">Copiar bloco</button></div>
      <div class="terminal"><div class="bar"><span></span><span></span><span></span><b>comandos-logs.sh</b></div><pre><code id="code-logs"><span class="sh-comment"># 01. Logs systemd - Consulta logs centralizados do sistema.</span>
<span class="sh-cmd">journalctl</span> <span class="sh-flag">-xe</span>
<span class="sh-cmd">journalctl</span> <span class="sh-flag">--since</span> <span class="sh-str">&quot;1 hour ago&quot;</span>

<span class="sh-comment"># 02. Logs do kernel - Mostra mensagens do kernel relacionadas a drivers e rede.</span>
<span class="sh-cmd">journalctl</span> <span class="sh-flag">-k</span>
dmesg <span class="sh-flag">-T</span><span class="sh-pipe"> | </span>tail <span class="sh-flag">-100</span>

<span class="sh-comment"># 03. Autenticação - Mostra tentativas de login, sudo e SSH.</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">grep</span> <span class="sh-flag">-Ei</span> <span class="sh-str">&quot;failed|accepted|sudo&quot;</span> /var/log/auth.log
<span class="sh-sudo">sudo</span> <span class="sh-cmd">grep</span> <span class="sh-flag">-Ei</span> <span class="sh-str">&quot;failed|accepted|sudo&quot;</span> /var/log/secure

<span class="sh-comment"># 04. Acompanhamento em tempo real - Segue logs enquanto eventos ocorrem.</span>
<span class="sh-sudo">sudo</span> tail <span class="sh-flag">-f</span> /var/log/syslog
<span class="sh-sudo">sudo</span> tail <span class="sh-flag">-f</span> /var/log/messages

<span class="sh-comment"># 05. Filtragem de eventos - Extrai padrões, IPs e contagens de logs.</span>
<span class="sh-cmd">grep</span> <span class="sh-flag">-Ei</span> <span class="sh-str">&quot;error|fail|denied|timeout&quot;</span> /var/log/syslog
awk <span class="sh-str">&#x27;{print $1,$2,$3,$5}&#x27;</span> /var/log/syslog<span class="sh-pipe"> | </span>head

<span class="sh-comment"># 06. Sessões de usuários - Mostra logins recentes e usuários conectados.</span>
w
last <span class="sh-flag">-F</span><span class="sh-pipe"> | </span>head <span class="sh-flag">-20</span>

<span class="sh-comment"># 07. Consulta auditd - Pesquisa eventos do Linux Audit.</span>
<span class="sh-sudo">sudo</span> ausearch <span class="sh-flag">-m</span> USER_LOGIN <span class="sh-flag">-ts</span> today
<span class="sh-sudo">sudo</span> ausearch <span class="sh-flag">-k</span> network_changes

<span class="sh-comment"># 08. Rotação de logs - Valida configuração de rotação e compressão.</span>
<span class="sh-sudo">sudo</span> logrotate <span class="sh-flag">-d</span> /etc/logrotate.conf</code></pre></div>
      <div class="details-card"><h3>Mapa rápido de uso</h3><table><thead><tr><th>#</th><th>Comando</th><th>Finalidade</th><th>Aplicação prática</th></tr></thead><tbody><tr class="cmd-row" data-search="logs e auditoria operacional journalctl geral logs systemd consulta logs centralizados do sistema. use filtros por unidade, prioridade e período."><td class="num">01</td><td><b>journalctl geral</b><span>Logs systemd</span></td><td>Consulta logs centralizados do sistema.</td><td>Use filtros por unidade, prioridade e período.</td></tr><tr class="cmd-row" data-search="logs e auditoria operacional journalctl kernel logs do kernel mostra mensagens do kernel relacionadas a drivers e rede. útil para nics, firmware, link down/up e erros."><td class="num">02</td><td><b>journalctl kernel</b><span>Logs do kernel</span></td><td>Mostra mensagens do kernel relacionadas a drivers e rede.</td><td>Útil para NICs, firmware, link down/up e erros.</td></tr><tr class="cmd-row" data-search="logs e auditoria operacional auth logs autenticação mostra tentativas de login, sudo e ssh. o caminho pode variar entre distribuições."><td class="num">03</td><td><b>auth logs</b><span>Autenticação</span></td><td>Mostra tentativas de login, sudo e SSH.</td><td>O caminho pode variar entre distribuições.</td></tr><tr class="cmd-row" data-search="logs e auditoria operacional tail -f acompanhamento em tempo real segue logs enquanto eventos ocorrem. use em outra janela durante testes de serviço."><td class="num">04</td><td><b>tail -f</b><span>Acompanhamento em tempo real</span></td><td>Segue logs enquanto eventos ocorrem.</td><td>Use em outra janela durante testes de serviço.</td></tr><tr class="cmd-row" data-search="logs e auditoria operacional grep / awk filtragem de eventos extrai padrões, ips e contagens de logs. base para relatórios rápidos de troubleshooting."><td class="num">05</td><td><b>grep / awk</b><span>Filtragem de eventos</span></td><td>Extrai padrões, IPs e contagens de logs.</td><td>Base para relatórios rápidos de troubleshooting.</td></tr><tr class="cmd-row" data-search="logs e auditoria operacional last / w sessões de usuários mostra logins recentes e usuários conectados. importante em administração remota e auditoria."><td class="num">06</td><td><b>last / w</b><span>Sessões de usuários</span></td><td>Mostra logins recentes e usuários conectados.</td><td>Importante em administração remota e auditoria.</td></tr><tr class="cmd-row" data-search="logs e auditoria operacional ausearch consulta auditd pesquisa eventos do linux audit. usado em ambientes com trilha de auditoria habilitada."><td class="num">07</td><td><b>ausearch</b><span>Consulta auditd</span></td><td>Pesquisa eventos do Linux Audit.</td><td>Usado em ambientes com trilha de auditoria habilitada.</td></tr><tr class="cmd-row" data-search="logs e auditoria operacional logrotate rotação de logs valida configuração de rotação e compressão. evita crescimento excessivo de logs."><td class="num">08</td><td><b>logrotate</b><span>Rotação de logs</span></td><td>Valida configuração de rotação e compressão.</td><td>Evita crescimento excessivo de logs.</td></tr></tbody></table></div>
    </section>
<section class="section" id="automacao">
      <div class="section-title"><div><span class="section-kicker">⚙️ Tema 13</span><h2>Automação, Scripts e Administração Remota</h2><p>Comandos úteis para executar tarefas repetitivas, coletar informações e administrar hosts remotos.</p></div><button class="copy-section" data-target="code-automacao">Copiar bloco</button></div>
      <div class="terminal"><div class="bar"><span></span><span></span><span></span><b>comandos-automacao.sh</b></div><pre><code id="code-automacao"><span class="sh-comment"># 01. Executar teste em vários hosts - Percorre uma lista de IPs e testa conectividade.</span>
<span class="sh-cmd">for</span> <span class="sh-cmd">ip</span> in 192.168.1.{1..254}; <span class="sh-cmd">do</span> <span class="sh-cmd">ping</span> <span class="sh-flag">-c1</span> <span class="sh-flag">-W1</span> <span class="sh-var">$ip</span> &gt;/dev/null<span class="sh-pipe"> &amp;&amp; </span><span class="sh-cmd">echo</span> <span class="sh-str">&quot;$ip ativo&quot;</span>; <span class="sh-cmd">done</span>

<span class="sh-comment"># 02. Comando remoto com SSH - Executa comando em vários servidores listados em arquivo.</span>
<span class="sh-cmd">while</span> read <span class="sh-cmd">host</span>; <span class="sh-cmd">do</span> <span class="sh-cmd">ssh</span> <span class="sh-flag">-n</span> <span class="sh-var">$host</span> <span class="sh-str">&quot;hostname; ip -br addr&quot;</span>; <span class="sh-cmd">done</span> &lt; hosts.txt

<span class="sh-comment"># 03. Teste com Ansible - Valida conectividade e autenticação no inventário.</span>
<span class="sh-cmd">ansible</span> all <span class="sh-flag">-i</span> hosts.ini <span class="sh-flag">-m</span> <span class="sh-cmd">ping</span>
<span class="sh-cmd">ansible</span> all <span class="sh-flag">-i</span> hosts.ini <span class="sh-flag">-a</span> <span class="sh-str">&quot;ip -br addr&quot;</span>

<span class="sh-comment"># 04. Agendamento de tarefas - Edita tarefas recorrentes do usuário.</span>
<span class="sh-cmd">crontab</span> <span class="sh-flag">-e</span>
<span class="sh-cmd">crontab</span> <span class="sh-flag">-l</span>

<span class="sh-comment"># 05. Agendamento moderno - Alternativa ao cron com unidades systemd.</span>
<span class="sh-cmd">systemctl</span> <span class="sh-sub">list-timers</span>
<span class="sh-cmd">systemctl</span> <span class="sh-sub">status</span> minha-tarefa.timer

<span class="sh-comment"># 06. Repetir comando - Executa comando em intervalos regulares.</span>
<span class="sh-cmd">watch</span> <span class="sh-flag">-n</span> 2 <span class="sh-str">&quot;ip -br addr; ip route&quot;</span>

<span class="sh-comment"># 07. Gravar sessão de terminal - Registra comandos e saídas em arquivo.</span>
<span class="sh-cmd">script</span> administracao-rede.log

<span class="sh-comment"># 08. Salvar e exibir saída - Mostra saída no terminal e grava em arquivo.</span>
<span class="sh-cmd">ip</span> <span class="sh-sub">addr</span><span class="sh-pipe"> | </span><span class="sh-cmd">tee</span> inventario-ip.txt
<span class="sh-cmd">ss</span> <span class="sh-flag">-tulpen</span><span class="sh-pipe"> | </span><span class="sh-sudo">sudo</span> <span class="sh-cmd">tee</span> portas-abertas.txt</code></pre></div>
      <div class="details-card"><h3>Mapa rápido de uso</h3><table><thead><tr><th>#</th><th>Comando</th><th>Finalidade</th><th>Aplicação prática</th></tr></thead><tbody><tr class="cmd-row" data-search="automação, scripts e administração remota for loop hosts executar teste em vários hosts percorre uma lista de ips e testa conectividade. base simples para automação de inventário."><td class="num">01</td><td><b>for loop hosts</b><span>Executar teste em vários hosts</span></td><td>Percorre uma lista de IPs e testa conectividade.</td><td>Base simples para automação de inventário.</td></tr><tr class="cmd-row" data-search="automação, scripts e administração remota parallel ssh comando remoto com ssh executa comando em vários servidores listados em arquivo. exige chaves ssh e autorização administrativa."><td class="num">02</td><td><b>parallel ssh</b><span>Comando remoto com SSH</span></td><td>Executa comando em vários servidores listados em arquivo.</td><td>Exige chaves SSH e autorização administrativa.</td></tr><tr class="cmd-row" data-search="automação, scripts e administração remota ansible ping teste com ansible valida conectividade e autenticação no inventário. ideal para administração de múltiplos servidores."><td class="num">03</td><td><b>ansible ping</b><span>Teste com Ansible</span></td><td>Valida conectividade e autenticação no inventário.</td><td>Ideal para administração de múltiplos servidores.</td></tr><tr class="cmd-row" data-search="automação, scripts e administração remota cron agendamento de tarefas edita tarefas recorrentes do usuário. use para coletas periódicas e scripts de manutenção."><td class="num">04</td><td><b>cron</b><span>Agendamento de tarefas</span></td><td>Edita tarefas recorrentes do usuário.</td><td>Use para coletas periódicas e scripts de manutenção.</td></tr><tr class="cmd-row" data-search="automação, scripts e administração remota systemd timer agendamento moderno alternativa ao cron com unidades systemd. boa escolha para serviços e automações robustas."><td class="num">05</td><td><b>systemd timer</b><span>Agendamento moderno</span></td><td>Alternativa ao cron com unidades systemd.</td><td>Boa escolha para serviços e automações robustas.</td></tr><tr class="cmd-row" data-search="automação, scripts e administração remota watch repetir comando executa comando em intervalos regulares. excelente para acompanhar mudanças durante troubleshooting."><td class="num">06</td><td><b>watch</b><span>Repetir comando</span></td><td>Executa comando em intervalos regulares.</td><td>Excelente para acompanhar mudanças durante troubleshooting.</td></tr><tr class="cmd-row" data-search="automação, scripts e administração remota script gravar sessão de terminal registra comandos e saídas em arquivo. útil para documentação de laboratório e auditoria."><td class="num">07</td><td><b>script</b><span>Gravar sessão de terminal</span></td><td>Registra comandos e saídas em arquivo.</td><td>Útil para documentação de laboratório e auditoria.</td></tr><tr class="cmd-row" data-search="automação, scripts e administração remota tee salvar e exibir saída mostra saída no terminal e grava em arquivo. prático em coletas de evidência e relatórios."><td class="num">08</td><td><b>tee</b><span>Salvar e exibir saída</span></td><td>Mostra saída no terminal e grava em arquivo.</td><td>Prático em coletas de evidência e relatórios.</td></tr></tbody></table></div>
    </section>
<section class="section" id="troubleshooting">
      <div class="section-title"><div><span class="section-kicker">🛠️ Tema 14</span><h2>Fluxos Rápidos de Troubleshooting</h2><p>Sequências recomendadas para problemas comuns de rede.</p></div><button class="copy-section" data-target="code-troubleshooting">Copiar bloco</button></div>
      <div class="terminal"><div class="bar"><span></span><span></span><span></span><b>comandos-troubleshooting.sh</b></div><pre><code id="code-troubleshooting"><span class="sh-comment"># 01. Diagnóstico quando host não recebe endereço - Verifica link, DHCP e logs.</span>
<span class="sh-cmd">ip</span> <span class="sh-sub">link</span> <span class="sh-sub">show</span>
<span class="sh-cmd">ip</span> <span class="sh-flag">-br</span> <span class="sh-sub">addr</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">dhclient</span> <span class="sh-flag">-v</span> eth0
<span class="sh-cmd">journalctl</span> <span class="sh-flag">-u</span> NetworkManager <span class="sh-flag">--since</span> <span class="sh-str">&quot;30 min ago&quot;</span>

<span class="sh-comment"># 02. Diagnóstico de acesso externo - Valida IP, rota, DNS e HTTP.</span>
<span class="sh-cmd">ip</span> <span class="sh-sub">route</span>
<span class="sh-cmd">ping</span> <span class="sh-flag">-c</span> 4 8.8.8.8
<span class="sh-cmd">dig</span> peotta.github.io
<span class="sh-cmd">curl</span> <span class="sh-flag">-I</span> https://peotta.github.io

<span class="sh-comment"># 03. Diagnóstico de serviço - Confirma serviço, porta local, firewall e teste remoto.</span>
<span class="sh-cmd">systemctl</span> <span class="sh-sub">status</span> nginx
<span class="sh-sudo">sudo</span> <span class="sh-cmd">ss</span> <span class="sh-flag">-tulpen</span><span class="sh-pipe"> | </span><span class="sh-cmd">grep</span> :80
<span class="sh-sudo">sudo</span> <span class="sh-cmd">firewall-cmd</span> <span class="sh-flag">--list-all</span> || <span class="sh-sudo">sudo</span> <span class="sh-cmd">ufw</span> <span class="sh-sub">status</span>
<span class="sh-cmd">nc</span> <span class="sh-flag">-vz</span> servidor 80

<span class="sh-comment"># 04. Diagnóstico de performance de rede - Mede rota, perda, banda e consumo por processo.</span>
<span class="sh-cmd">mtr</span> <span class="sh-flag">-rw</span> 8.8.8.8
<span class="sh-cmd">iperf3</span> <span class="sh-flag">-c</span> servidor
<span class="sh-sudo">sudo</span> <span class="sh-cmd">iftop</span> <span class="sh-flag">-i</span> eth0
<span class="sh-sudo">sudo</span> <span class="sh-cmd">nethogs</span> eth0

<span class="sh-comment"># 05. Diagnóstico de resolução - Compara resolução local, NSS e servidores externos.</span>
<span class="sh-cmd">getent</span> hosts peotta.github.io
<span class="sh-cmd">dig</span> peotta.github.io
<span class="sh-cmd">dig</span> @8.8.8.8 peotta.github.io
<span class="sh-cmd">resolvectl</span> <span class="sh-sub">status</span>

<span class="sh-comment"># 06. Link oscilando - Procura eventos de link e erros físicos.</span>
<span class="sh-cmd">journalctl</span> <span class="sh-flag">-k</span><span class="sh-pipe"> | </span><span class="sh-cmd">grep</span> <span class="sh-flag">-Ei</span> <span class="sh-str">&quot;link is down|link is up|eth0|enp&quot;</span>
<span class="sh-sudo">sudo</span> <span class="sh-cmd">ethtool</span> eth0
<span class="sh-sudo">sudo</span> <span class="sh-cmd">ethtool</span> <span class="sh-flag">-S</span> eth0

<span class="sh-comment"># 07. Detecção básica - Verifica ARP e mensagens do kernel.</span>
<span class="sh-cmd">ip</span> <span class="sh-sub">neigh</span> <span class="sh-sub">show</span>
<span class="sh-cmd">arping</span> <span class="sh-flag">-D</span> <span class="sh-flag">-I</span> eth0 192.168.1.20
<span class="sh-cmd">journalctl</span> <span class="sh-flag">-k</span><span class="sh-pipe"> | </span><span class="sh-cmd">grep</span> <span class="sh-flag">-i</span> duplicate

<span class="sh-comment"># 08. Relatório rápido - Gera arquivos com estado de rede para análise posterior.</span>
<span class="sh-cmd">mkdir</span> <span class="sh-flag">-p</span> coleta-rede
<span class="sh-cmd">ip</span> <span class="sh-sub">addr</span><span class="sh-pipe"> &gt; </span>coleta-rede/ip-addr.txt
<span class="sh-cmd">ip</span> <span class="sh-sub">route</span><span class="sh-pipe"> &gt; </span>coleta-rede/ip-route.txt
<span class="sh-cmd">ss</span> <span class="sh-flag">-tulpen</span><span class="sh-pipe"> &gt; </span>coleta-rede/portas.txt
<span class="sh-cmd">journalctl</span> <span class="sh-flag">--since</span> <span class="sh-str">&quot;1 hour ago&quot;</span><span class="sh-pipe"> &gt; </span>coleta-rede/logs.txt</code></pre></div>
      <div class="details-card"><h3>Mapa rápido de uso</h3><table><thead><tr><th>#</th><th>Comando</th><th>Finalidade</th><th>Aplicação prática</th></tr></thead><tbody><tr class="cmd-row" data-search="fluxos rápidos de troubleshooting sem ip diagnóstico quando host não recebe endereço verifica link, dhcp e logs. siga a ordem para separar problema físico, dhcp ou configuração."><td class="num">01</td><td><b>Sem IP</b><span>Diagnóstico quando host não recebe endereço</span></td><td>Verifica link, DHCP e logs.</td><td>Siga a ordem para separar problema físico, DHCP ou configuração.</td></tr><tr class="cmd-row" data-search="fluxos rápidos de troubleshooting sem internet diagnóstico de acesso externo valida ip, rota, dns e http. ajuda a diferenciar problema local, gateway, dns ou aplicação."><td class="num">02</td><td><b>Sem Internet</b><span>Diagnóstico de acesso externo</span></td><td>Valida IP, rota, DNS e HTTP.</td><td>Ajuda a diferenciar problema local, gateway, DNS ou aplicação.</td></tr><tr class="cmd-row" data-search="fluxos rápidos de troubleshooting porta inacessível diagnóstico de serviço confirma serviço, porta local, firewall e teste remoto. útil para ssh, web, banco e apis internas."><td class="num">03</td><td><b>Porta inacessível</b><span>Diagnóstico de serviço</span></td><td>Confirma serviço, porta local, firewall e teste remoto.</td><td>Útil para SSH, web, banco e APIs internas.</td></tr><tr class="cmd-row" data-search="fluxos rápidos de troubleshooting lentidão diagnóstico de performance de rede mede rota, perda, banda e consumo por processo. combine medições em horários diferentes."><td class="num">04</td><td><b>Lentidão</b><span>Diagnóstico de performance de rede</span></td><td>Mede rota, perda, banda e consumo por processo.</td><td>Combine medições em horários diferentes.</td></tr><tr class="cmd-row" data-search="fluxos rápidos de troubleshooting problema de dns diagnóstico de resolução compara resolução local, nss e servidores externos. mostra se a falha é no resolvedor local ou no dns autoritativo."><td class="num">05</td><td><b>Problema de DNS</b><span>Diagnóstico de resolução</span></td><td>Compara resolução local, NSS e servidores externos.</td><td>Mostra se a falha é no resolvedor local ou no DNS autoritativo.</td></tr><tr class="cmd-row" data-search="fluxos rápidos de troubleshooting interface flapping link oscilando procura eventos de link e erros físicos. pode indicar cabo, porta de switch, driver ou energia."><td class="num">06</td><td><b>Interface flapping</b><span>Link oscilando</span></td><td>Procura eventos de link e erros físicos.</td><td>Pode indicar cabo, porta de switch, driver ou energia.</td></tr><tr class="cmd-row" data-search="fluxos rápidos de troubleshooting conflito de ip detecção básica verifica arp e mensagens do kernel. conflitos podem causar perda intermitente de conexão."><td class="num">07</td><td><b>Conflito de IP</b><span>Detecção básica</span></td><td>Verifica ARP e mensagens do kernel.</td><td>Conflitos podem causar perda intermitente de conexão.</td></tr><tr class="cmd-row" data-search="fluxos rápidos de troubleshooting checklist de coleta relatório rápido gera arquivos com estado de rede para análise posterior. use antes de alterar configurações em produção."><td class="num">08</td><td><b>Checklist de coleta</b><span>Relatório rápido</span></td><td>Gera arquivos com estado de rede para análise posterior.</td><td>Use antes de alterar configurações em produção.</td></tr></tbody></table></div>
    </section>
`,"windows-redes":`<!-- Conteúdo de guias/windows-redes.html: uma <section> por tema. -->
<!-- hero
<span class="eyebrow">Windows • PowerShell • Redes • Troubleshooting</span>
      <h1>Comandos Windows para Administração de Redes</h1>
      <div class="note"><b>Boa prática:</b> comandos de consulta podem ser usados livremente em laboratórios. Comandos que alteram IP, rotas, firewall, interfaces, serviços ou políticas devem ser testados antes e aplicados com controle de mudança. Comandos marcados com <strong>[Admin]</strong> requerem prompt elevado.</div>
-->
<section class="section" id="inventario">
      <div class="section-title"><div><span class="section-kicker">🧭 Tema 01</span><h2>Inventário e Identificação da Rede</h2><p>Comandos para descobrir interfaces, endereços, MACs, rotas, gateways, nomes e estado geral da conectividade no Windows.</p></div><button class="copy-section" data-target="code-inventario">Copiar bloco</button></div>
      <div class="terminal"><div class="bar"><span></span><span></span><span></span><b>comandos-inventario.ps1 / .bat</b></div><pre><code id="code-inventario"><span class="ps-comment"># 01. Identificação do host - hostname, SO, BIOS e domínio.</span>
<span class="ps-cmd">systeminfo</span>
<span class="ps-cmd">Get-ComputerInfo</span><span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> CsName,OsName,OsVersion,CsDomain

<span class="ps-comment"># 02. Endereços por interface - IPs, MACs, gateway e DNS de cada adaptador.</span>
<span class="ps-cmd">ipconfig</span> <span class="ps-param">/all</span>
<span class="ps-cmd">Get-NetIPAddress</span><span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> InterfaceAlias,IPAddress,PrefixLength,AddressFamily

<span class="ps-comment"># 03. Estado de enlaces - interfaces, status, velocidade e MTU.</span>
<span class="ps-cmd">Get-NetAdapter</span><span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> Name,Status,LinkSpeed,MacAddress,MTU

<span class="ps-comment"># 04. Tabela de rotas - rota padrão e rotas específicas.</span>
<span class="ps-cmd">route</span> print
<span class="ps-cmd">Get-NetRoute</span><span class="ps-pipe"> | </span><span class="ps-cmd">Sort-Object</span> RouteMetric<span class="ps-pipe"> | </span><span class="ps-cmd">Format-Table</span> <span class="ps-param">-AutoSize</span>

<span class="ps-comment"># 05. Resumo de adaptadores de rede - todos os adaptadores e estados.</span>
<span class="ps-cmd">Get-NetAdapter</span><span class="ps-pipe"> | </span><span class="ps-cmd">Format-Table</span> Name,InterfaceDescription,Status,LinkSpeed

<span class="ps-comment"># 06. Características físicas - driver, velocidade e fabricante da NIC.</span>
<span class="ps-cmd">Get-NetAdapterAdvancedProperty</span> <span class="ps-param">-Name</span> <span class="ps-str">&quot;Ethernet&quot;</span>
<span class="ps-cmd">Get-CimInstance</span> Win32_NetworkAdapter<span class="ps-pipe"> | </span><span class="ps-cmd">Where-Object</span>{<span class="ps-var">$_.NetEnabled</span>}<span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> Name,Speed,MACAddress

<span class="ps-comment"># 07. Informações de hardware - inventário completo de rede via WMI.</span>
<span class="ps-cmd">Get-CimInstance</span> Win32_NetworkAdapterConfiguration<span class="ps-pipe"> | </span><span class="ps-cmd">Where-Object</span>{<span class="ps-var">$_.IPEnabled</span>}<span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> Description,IPAddress,DefaultIPGateway,DNSServerSearchOrder

<span class="ps-comment"># 08. Interfaces do sistema - listar adaptadores e GUIDs.</span>
<span class="ps-cmd">Get-NetIPInterface</span><span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> InterfaceAlias,AddressFamily,ConnectionState,NlMtu</code></pre></div>
      <div class="details-card"><h3>Mapa rápido de uso</h3><table><thead><tr><th>#</th><th>Comando</th><th>Finalidade</th><th>Aplicação prática</th></tr></thead><tbody><tr class="cmd-row" data-search="inventário e identificação da rede systeminfo identificação do host mostra hostname, so, bios, domínio e hotfixes. use para documentar estações e servidores antes de iniciar manutenção."><td class="num">01</td><td><b>systeminfo</b><span>Identificação do host</span></td><td>Mostra hostname, SO, BIOS, domínio e hotfixes.</td><td>Use para documentar estações e servidores antes de iniciar manutenção.</td></tr><tr class="cmd-row" data-search="inventário e identificação da rede ipconfig /all endereços por interface lista ips, macs, gateway, dns e estado dhcp. primeiro comando para inventário de rede e troubleshooting de ip."><td class="num">02</td><td><b>ipconfig /all</b><span>Endereços por interface</span></td><td>Lista IPs, MACs, gateway, DNS e estado DHCP.</td><td>Primeiro comando para inventário de rede e troubleshooting de IP.</td></tr><tr class="cmd-row" data-search="inventário e identificação da rede get-netadapter estado de enlaces mostra interfaces, status operacional e velocidade. use para validar cabos, links virtuais e adaptadores desativados."><td class="num">03</td><td><b>Get-NetAdapter</b><span>Estado de enlaces</span></td><td>Mostra interfaces, status operacional e velocidade.</td><td>Use para validar cabos, links virtuais e adaptadores desativados.</td></tr><tr class="cmd-row" data-search="inventário e identificação da rede route print tabela de rotas exibe rota padrão, rotas específicas e métricas. primeiro comando para investigar ausência de conectividade fora da sub-rede."><td class="num">04</td><td><b>route print</b><span>Tabela de rotas</span></td><td>Exibe rota padrão, rotas específicas e métricas.</td><td>Primeiro comando para investigar ausência de conectividade fora da sub-rede.</td></tr><tr class="cmd-row" data-search="inventário e identificação da rede get-netadapter resumo de adaptadores lista todos os adaptadores e estados powershell. mais detalhado que ipconfig - inclui adaptadores virtuais e vpn."><td class="num">05</td><td><b>Get-NetAdapter</b><span>Resumo de adaptadores</span></td><td>Lista todos os adaptadores e estados PowerShell.</td><td>Mais detalhado que ipconfig - inclui adaptadores virtuais e VPN.</td></tr><tr class="cmd-row" data-search="inventário e identificação da rede get-netadapteradvancedproperty características físicas exibe propriedades avançadas da nic. útil para detectar duplex mismatch, offloading e configurações de driver."><td class="num">06</td><td><b>Get-NetAdapterAdvancedProperty</b><span>Características físicas</span></td><td>Exibe propriedades avançadas da NIC.</td><td>Útil para detectar duplex mismatch, offloading e configurações de driver.</td></tr><tr class="cmd-row" data-search="inventário e identificação da rede get-ciminstance win32_networkadapterconfiguration inventário via cim retorna configuração completa de ip via wmi/cim. ideal para inventário remoto e scripts de auditoria automática."><td class="num">07</td><td><b>Get-CimInstance Win32_NetworkAdapterConfiguration</b><span>Inventário via CIM</span></td><td>Retorna configuração completa de IP via WMI/CIM.</td><td>Ideal para inventário remoto e scripts de auditoria automática.</td></tr><tr class="cmd-row" data-search="inventário e identificação da rede get-netipinterface interfaces do sistema lista todas as interfaces ip com estado de conexão. inclui adaptadores virtuais, loopback e tunelamentos."><td class="num">08</td><td><b>Get-NetIPInterface</b><span>Interfaces do sistema</span></td><td>Lista todas as interfaces IP com estado de conexão.</td><td>Inclui adaptadores virtuais, loopback e tunelamentos.</td></tr></tbody></table></div>
    </section>
<section class="section" id="conectividade">
      <div class="section-title"><div><span class="section-kicker">📡 Tema 02</span><h2>Conectividade e Diagnóstico Básico</h2><p>Testes essenciais para validar alcance, latência, perda de pacotes e caminho de rede no Windows.</p></div><button class="copy-section" data-target="code-conectividade">Copiar bloco</button></div>
      <div class="terminal"><div class="bar"><span></span><span></span><span></span><b>comandos-conectividade.ps1</b></div><pre><code id="code-conectividade"><span class="ps-comment"># 01. Teste ICMP de alcance - verifica se um host responde e mede latência.</span>
<span class="ps-cmd">ping</span> 8.8.8.8
<span class="ps-cmd">ping</span> <span class="ps-param">-n</span> 4 peotta.github.io
<span class="ps-cmd">Test-Connection</span> <span class="ps-param">-ComputerName</span> 8.8.8.8 <span class="ps-param">-Count</span> 4

<span class="ps-comment"># 02. Caminho até o destino - mostra saltos percorridos e onde ocorre perda.</span>
<span class="ps-cmd">tracert</span> 8.8.8.8
<span class="ps-cmd">tracert</span> peotta.github.io
<span class="ps-cmd">Test-NetConnection</span> <span class="ps-param">-ComputerName</span> 8.8.8.8 <span class="ps-param">-TraceRoute</span>

<span class="ps-comment"># 03. Diagnóstico TCP de porta - verifica se uma porta TCP está aberta.</span>
<span class="ps-cmd">Test-NetConnection</span> <span class="ps-param">-ComputerName</span> 192.168.1.10 <span class="ps-param">-Port</span> 443
<span class="ps-cmd">Test-NetConnection</span> <span class="ps-param">-ComputerName</span> smtp.gmail.com <span class="ps-param">-Port</span> 25 <span class="ps-param">-InformationLevel</span> Detailed

<span class="ps-comment"># 04. Tabela ARP - mostra vizinhos da camada 2 conhecidos pelo host.</span>
<span class="ps-cmd">arp</span> <span class="ps-param">-a</span>
<span class="ps-cmd">Get-NetNeighbor</span><span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> InterfaceAlias,IPAddress,LinkLayerAddress,State

<span class="ps-comment"># 05. Teste HTTP/HTTPS - valida conectividade em camada de aplicação.</span>
<span class="ps-cmd">Invoke-WebRequest</span> <span class="ps-param">-Uri</span> https://peotta.github.io <span class="ps-param">-UseBasicParsing</span><span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> StatusCode
curl.exe <span class="ps-param">-I</span> https://peotta.github.io

<span class="ps-comment"># 06. Resolução de nome e alcance simultâneos - diagnóstico completo.</span>
<span class="ps-cmd">Resolve-DnsName</span> peotta.github.io<span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> Name,Type,IPAddress
<span class="ps-cmd">Test-NetConnection</span> <span class="ps-param">-ComputerName</span> peotta.github.io <span class="ps-param">-Port</span> 80

<span class="ps-comment"># 07. Medição de banda - iperf3 para Windows (requer instalação).</span>
<span class="ps-comment"># Servidor: iperf3 -s</span>
iperf3 <span class="ps-param">-c</span> 192.168.1.10 <span class="ps-param">-P</span> 4
iperf3 <span class="ps-param">-c</span> 192.168.1.10 <span class="ps-param">-u</span> <span class="ps-param">-b</span> 100M

<span class="ps-comment"># 08. Diagnóstico de rede completo - relatório automático do Windows.</span>
<span class="ps-cmd">Get-NetConnectionProfile</span>
<span class="ps-cmd">netsh</span> interface ip show config</code></pre></div>
      <div class="details-card"><h3>Mapa rápido de uso</h3><table><thead><tr><th>#</th><th>Comando</th><th>Finalidade</th><th>Aplicação prática</th></tr></thead><tbody><tr class="cmd-row" data-search="conectividade e diagnóstico básico ping / test-connection teste icmp de alcance verifica alcance e mede rtt para um destino. use test-connection em scripts powershell - retorna objetos, não texto."><td class="num">01</td><td><b>ping / Test-Connection</b><span>Teste ICMP de alcance</span></td><td>Verifica alcance e mede RTT para um destino.</td><td>Use Test-Connection em scripts PowerShell - retorna objetos, não texto.</td></tr><tr class="cmd-row" data-search="conectividade e diagnóstico básico tracert / test-netconnection -traceroute caminho até destino mostra saltos e onde ocorre perda ou alta latência. tracert usa icmp ttl - pode ser bloqueado por firewalls intermediários."><td class="num">02</td><td><b>tracert / Test-NetConnection -TraceRoute</b><span>Caminho até destino</span></td><td>Mostra saltos e onde ocorre perda ou alta latência.</td><td>tracert usa ICMP TTL - pode ser bloqueado por firewalls intermediários.</td></tr><tr class="cmd-row" data-search="conectividade e diagnóstico básico test-netconnection -port diagnóstico tcp testa se uma porta tcp está aberta e acessível. equivalente ao nc -vz do linux. excelente para validar serviços."><td class="num">03</td><td><b>Test-NetConnection -Port</b><span>Diagnóstico TCP</span></td><td>Testa se uma porta TCP está aberta e acessível.</td><td>Equivalente ao nc -vz do Linux. Excelente para validar serviços.</td></tr><tr class="cmd-row" data-search="conectividade e diagnóstico básico arp -a / get-netneighbor tabela arp mostra vizinhos l2 com seus macs resolvidos. use para investigar conflitos de ip e gateway inacessível."><td class="num">04</td><td><b>arp -a / Get-NetNeighbor</b><span>Tabela ARP</span></td><td>Mostra vizinhos L2 com seus MACs resolvidos.</td><td>Use para investigar conflitos de IP e gateway inacessível.</td></tr><tr class="cmd-row" data-search="conectividade e diagnóstico básico invoke-webrequest / curl.exe teste http/https valida conectividade em camada de aplicação web. mais preciso que ping quando o serviço é http/https."><td class="num">05</td><td><b>Invoke-WebRequest / curl.exe</b><span>Teste HTTP/HTTPS</span></td><td>Valida conectividade em camada de aplicação web.</td><td>Mais preciso que ping quando o serviço é HTTP/HTTPS.</td></tr><tr class="cmd-row" data-search="conectividade e diagnóstico básico resolve-dnsname + test-netconnection diagnóstico completo combina resolução dns e teste de porta em sequência. use para validar serviços externos em uma única sessão."><td class="num">06</td><td><b>Resolve-DnsName + Test-NetConnection</b><span>Diagnóstico completo</span></td><td>Combina resolução DNS e teste de porta em sequência.</td><td>Use para validar serviços externos em uma única sessão.</td></tr><tr class="cmd-row" data-search="conectividade e diagnóstico básico iperf3 medição de banda mede vazão tcp/udp real entre dois pontos. baixar em github.com/ar51an/iperf3-win-builds para windows."><td class="num">07</td><td><b>iperf3</b><span>Medição de banda</span></td><td>Mede vazão TCP/UDP real entre dois pontos.</td><td>Baixar em github.com/ar51an/iperf3-win-builds para Windows.</td></tr><tr class="cmd-row" data-search="conectividade e diagnóstico básico get-netconnectionprofile perfil de rede mostra tipo de rede (pública/privada/domínio). importante pois o perfil afeta as regras de firewall aplicadas."><td class="num">08</td><td><b>Get-NetConnectionProfile</b><span>Perfil de rede</span></td><td>Mostra tipo de rede (pública/privada/domínio).</td><td>Importante pois o perfil afeta as regras de firewall aplicadas.</td></tr></tbody></table></div>
    </section>
<section class="section" id="ip">
      <div class="section-title"><div><span class="section-kicker">🌐 Tema 03</span><h2>Configuração IPv4, IPv6 e Rotas</h2><p>Comandos para configurar endereços IP, gateways, rotas estáticas e parâmetros de rede via netsh e PowerShell.</p></div><button class="copy-section" data-target="code-ip">Copiar bloco</button></div>
      <div class="terminal"><div class="bar"><span></span><span></span><span></span><b>comandos-ip.ps1 [Admin]</b></div><pre><code id="code-ip"><span class="ps-comment"># 01. Configurar IP estático - define endereço, máscara e gateway [Admin].</span>
<span class="ps-cmd">New-NetIPAddress</span> <span class="ps-param">-InterfaceAlias</span> <span class="ps-str">&quot;Ethernet&quot;</span> <span class="ps-param">-IPAddress</span> 192.168.10.20 <span class="ps-param">-PrefixLength</span> 24 <span class="ps-param">-DefaultGateway</span> 192.168.10.1
<span class="ps-comment"># via netsh (legado):</span>
<span class="ps-cmd">netsh</span> interface ip set address <span class="ps-str">&quot;Ethernet&quot;</span> static 192.168.10.20 255.255.255.0 192.168.10.1

<span class="ps-comment"># 02. Ativar DHCP - remove IP estático e solicita via DHCP [Admin].</span>
<span class="ps-cmd">Set-NetIPInterface</span> <span class="ps-param">-InterfaceAlias</span> <span class="ps-str">&quot;Ethernet&quot;</span> <span class="ps-param">-Dhcp</span> Enabled
<span class="ps-cmd">netsh</span> interface ip set address <span class="ps-str">&quot;Ethernet&quot;</span> dhcp

<span class="ps-comment"># 03. Configurar DNS manualmente [Admin].</span>
<span class="ps-cmd">Set-DnsClientServerAddress</span> <span class="ps-param">-InterfaceAlias</span> <span class="ps-str">&quot;Ethernet&quot;</span> <span class="ps-param">-ServerAddresses</span> (<span class="ps-str">&quot;8.8.8.8&quot;</span>,<span class="ps-str">&quot;1.1.1.1&quot;</span>)
<span class="ps-cmd">netsh</span> interface ip set dns <span class="ps-str">&quot;Ethernet&quot;</span> static 8.8.8.8

<span class="ps-comment"># 04. Adicionar rota estática - cria rota para rede específica [Admin].</span>
<span class="ps-cmd">route</span> add 10.20.0.0 mask 255.255.0.0 192.168.1.1
<span class="ps-cmd">New-NetRoute</span> <span class="ps-param">-DestinationPrefix</span> <span class="ps-str">&quot;10.20.0.0/16&quot;</span> <span class="ps-param">-NextHop</span> <span class="ps-str">&quot;192.168.1.1&quot;</span> <span class="ps-param">-InterfaceAlias</span> <span class="ps-str">&quot;Ethernet&quot;</span>

<span class="ps-comment"># 05. Remover rota - remove rota incorreta da tabela [Admin].</span>
<span class="ps-cmd">route</span> delete 10.20.0.0
<span class="ps-cmd">Remove-NetRoute</span> <span class="ps-param">-DestinationPrefix</span> <span class="ps-str">&quot;10.20.0.0/16&quot;</span> <span class="ps-param">-Confirm</span>:<span class="ps-var">$false</span>

<span class="ps-comment"># 06. Configurar IPv6 - adicionar endereço IPv6 estático [Admin].</span>
<span class="ps-cmd">New-NetIPAddress</span> <span class="ps-param">-InterfaceAlias</span> <span class="ps-str">&quot;Ethernet&quot;</span> <span class="ps-param">-IPAddress</span> <span class="ps-str">&quot;2001:db8:10::20&quot;</span> <span class="ps-param">-PrefixLength</span> 64
<span class="ps-cmd">netsh</span> interface ipv6 add address <span class="ps-str">&quot;Ethernet&quot;</span> 2001:db8:10::20/64

<span class="ps-comment"># 07. Habilitar roteamento IP no Windows - transforma a máquina em roteador [Admin].</span>
<span class="ps-cmd">Set-ItemProperty</span> <span class="ps-param">-Path</span> <span class="ps-str">&quot;HKLM:\\SYSTEM\\CurrentControlSet\\Services\\Tcpip\\Parameters&quot;</span> <span class="ps-param">-Name</span> <span class="ps-str">&quot;IPEnableRouter&quot;</span> <span class="ps-param">-Value</span> 1
<span class="ps-cmd">netsh</span> interface ipv4 set interface <span class="ps-str">&quot;Ethernet&quot;</span> forwarding=enabled

<span class="ps-comment"># 08. Liberar e renovar endereço DHCP.</span>
<span class="ps-cmd">ipconfig</span> <span class="ps-param">/release</span>
<span class="ps-cmd">ipconfig</span> <span class="ps-param">/renew</span>
<span class="ps-cmd">ipconfig</span> <span class="ps-param">/release6</span><span class="ps-comment"> # IPv6</span>
<span class="ps-cmd">ipconfig</span> <span class="ps-param">/renew6</span></code></pre></div>
      <div class="details-card"><h3>Mapa rápido de uso</h3><table><thead><tr><th>#</th><th>Comando</th><th>Finalidade</th><th>Aplicação prática</th></tr></thead><tbody><tr class="cmd-row" data-search="configuração ipv4, ipv6 e rotas new-netipaddress configurar ip estático define endereço, prefixo e gateway permanentemente. alterações via powershell persistem após reinício."><td class="num">01</td><td><b>New-NetIPAddress</b><span>Configurar IP estático</span></td><td>Define endereço, prefixo e gateway permanentemente.</td><td>Alterações via PowerShell persistem após reinício.</td></tr><tr class="cmd-row" data-search="configuração ipv4, ipv6 e rotas set-netipinterface -dhcp ativar dhcp remove configuração estática e usa dhcp. útil ao migrar de estático para dinâmico sem reconfiguração manual."><td class="num">02</td><td><b>Set-NetIPInterface -Dhcp</b><span>Ativar DHCP</span></td><td>Remove configuração estática e usa DHCP.</td><td>Útil ao migrar de estático para dinâmico sem reconfiguração manual.</td></tr><tr class="cmd-row" data-search="configuração ipv4, ipv6 e rotas set-dnsclientserveraddress configurar dns define servidores dns por interface. alteração persistente - preferível ao netsh em ambientes modernos."><td class="num">03</td><td><b>Set-DnsClientServerAddress</b><span>Configurar DNS</span></td><td>Define servidores DNS por interface.</td><td>Alteração persistente - preferível ao netsh em ambientes modernos.</td></tr><tr class="cmd-row" data-search="configuração ipv4, ipv6 e rotas route add / new-netroute adicionar rota estática cria rota para rede ou host específico. route add sem -p não persiste após reinício. use new-netroute para persistência."><td class="num">04</td><td><b>route add / New-NetRoute</b><span>Adicionar rota estática</span></td><td>Cria rota para rede ou host específico.</td><td>route add sem -p não persiste após reinício. Use New-NetRoute para persistência.</td></tr><tr class="cmd-row" data-search="configuração ipv4, ipv6 e rotas route delete / remove-netroute remover rota remove rota incorreta da tabela de roteamento. confirme a rota antes de remover para evitar perda de acesso remoto."><td class="num">05</td><td><b>route delete / Remove-NetRoute</b><span>Remover rota</span></td><td>Remove rota incorreta da tabela de roteamento.</td><td>Confirme a rota antes de remover para evitar perda de acesso remoto.</td></tr><tr class="cmd-row" data-search="configuração ipv4, ipv6 e rotas new-netipaddress (ipv6) configurar ipv6 adiciona endereço ipv6 estático à interface. use prefixo /64 para endereços unicast de site."><td class="num">06</td><td><b>New-NetIPAddress (IPv6)</b><span>Configurar IPv6</span></td><td>Adiciona endereço IPv6 estático à interface.</td><td>Use prefixo /64 para endereços unicast de site.</td></tr><tr class="cmd-row" data-search="configuração ipv4, ipv6 e rotas ipenablerouter habilitar roteamento ativa encaminhamento de pacotes entre interfaces. necessário para usar windows como roteador, nat ou gateway de vpn."><td class="num">07</td><td><b>IPEnableRouter</b><span>Habilitar roteamento</span></td><td>Ativa encaminhamento de pacotes entre interfaces.</td><td>Necessário para usar Windows como roteador, NAT ou gateway de VPN.</td></tr><tr class="cmd-row" data-search="configuração ipv4, ipv6 e rotas ipconfig /release /renew renovar dhcp libera ip atual e solicita novo lease ao servidor. use após alterações no servidor dhcp ou em problemas de endereçamento."><td class="num">08</td><td><b>ipconfig /release /renew</b><span>Renovar DHCP</span></td><td>Libera IP atual e solicita novo lease ao servidor.</td><td>Use após alterações no servidor DHCP ou em problemas de endereçamento.</td></tr></tbody></table></div>
    </section>
<section class="section" id="dns">
      <div class="section-title"><div><span class="section-kicker">🔎 Tema 04</span><h2>DNS e Resolução de Nomes</h2><p>Ferramentas para consultar registros DNS, testar resolução e diagnosticar falhas de nomes no Windows.</p></div><button class="copy-section" data-target="code-dns">Copiar bloco</button></div>
      <div class="terminal"><div class="bar"><span></span><span></span><span></span><b>comandos-dns.ps1</b></div><pre><code id="code-dns"><span class="ps-comment"># 01. Consulta DNS detalhada - resolve nomes e exibe registros A, AAAA, MX, NS, TXT.</span>
<span class="ps-cmd">Resolve-DnsName</span> peotta.github.io
<span class="ps-cmd">Resolve-DnsName</span> peotta.github.io <span class="ps-param">-Type</span> MX
<span class="ps-cmd">Resolve-DnsName</span> peotta.github.io <span class="ps-param">-Type</span> AAAA

<span class="ps-comment"># 02. Consulta em DNS específico - força resolução por servidor determinado.</span>
<span class="ps-cmd">Resolve-DnsName</span> peotta.github.io <span class="ps-param">-Server</span> 8.8.8.8
<span class="ps-cmd">Resolve-DnsName</span> example.com <span class="ps-param">-Server</span> 1.1.1.1 <span class="ps-param">-Type</span> MX

<span class="ps-comment"># 03. nslookup - ferramenta clássica disponível no cmd e PowerShell.</span>
<span class="ps-cmd">nslookup</span> peotta.github.io
<span class="ps-cmd">nslookup</span> <span class="ps-param">-type</span>=mx example.com
<span class="ps-cmd">nslookup</span> peotta.github.io 8.8.8.8

<span class="ps-comment"># 04. Ver DNS configurado por interface.</span>
<span class="ps-cmd">Get-DnsClientServerAddress</span><span class="ps-pipe"> | </span><span class="ps-cmd">Format-Table</span> InterfaceAlias,ServerAddresses
<span class="ps-cmd">ipconfig</span> <span class="ps-param">/all</span><span class="ps-pipe"> | </span><span class="ps-cmd">findstr</span> <span class="ps-str">&quot;DNS Servers&quot;</span>

<span class="ps-comment"># 05. Cache DNS local - listar e limpar entradas em cache.</span>
<span class="ps-cmd">Get-DnsClientCache</span><span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> Entry,RecordType,Data
<span class="ps-cmd">ipconfig</span> <span class="ps-param">/displaydns</span><span class="ps-pipe"> | </span>more
<span class="ps-cmd">ipconfig</span> <span class="ps-param">/flushdns</span><span class="ps-comment">          # [Admin] limpar cache DNS</span>
<span class="ps-cmd">Clear-DnsClientCache</span><span class="ps-comment">       # PowerShell - limpar cache</span>

<span class="ps-comment"># 06. Arquivo hosts - resolução local que precede DNS.</span>
notepad C:\\Windows\\System32\\drivers\\etc\\hosts
<span class="ps-cmd">Get-Content</span> C:\\Windows\\System32\\drivers\\etc\\hosts<span class="ps-pipe"> | </span><span class="ps-cmd">Where-Object</span>{<span class="ps-var">$_</span> <span class="ps-param">-notmatch</span> <span class="ps-str">&#x27;^#&#x27;</span> <span class="ps-param">-and</span> <span class="ps-var">$_.Trim</span>()}

<span class="ps-comment"># 07. Diagnóstico DNS no Windows Server - verificar serviço DNS local.</span>
<span class="ps-cmd">Get-Service</span> DNS
<span class="ps-cmd">Get-DnsServer</span><span class="ps-comment">                              # [Admin, módulo DNS Server]</span>
<span class="ps-cmd">Get-DnsServerResourceRecord</span> <span class="ps-param">-ZoneName</span> <span class="ps-str">&quot;exemplo.com.br&quot;</span> <span class="ps-param">-RRType</span> A

<span class="ps-comment"># 08. Teste de resolução reversa - PTR a partir de IP.</span>
<span class="ps-cmd">Resolve-DnsName</span> 8.8.8.8 <span class="ps-param">-Type</span> PTR
<span class="ps-cmd">nslookup</span> 8.8.8.8</code></pre></div>
      <div class="details-card"><h3>Mapa rápido de uso</h3><table><thead><tr><th>#</th><th>Comando</th><th>Finalidade</th><th>Aplicação prática</th></tr></thead><tbody><tr class="cmd-row" data-search="dns e resolução de nomes resolve-dnsname consulta dns detalhada resolve qualquer tipo de registro dns via powershell. ferramenta principal para análise dns em ambientes windows modernos."><td class="num">01</td><td><b>Resolve-DnsName</b><span>Consulta DNS detalhada</span></td><td>Resolve qualquer tipo de registro DNS via PowerShell.</td><td>Ferramenta principal para análise DNS em ambientes Windows modernos.</td></tr><tr class="cmd-row" data-search="dns e resolução de nomes resolve-dnsname -server dns específico força consulta em um resolvedor determinado. use para comparar respostas entre dns interno e externo."><td class="num">02</td><td><b>Resolve-DnsName -Server</b><span>DNS específico</span></td><td>Força consulta em um resolvedor determinado.</td><td>Use para comparar respostas entre DNS interno e externo.</td></tr><tr class="cmd-row" data-search="dns e resolução de nomes nslookup consulta dns clássica ferramenta interativa disponível no cmd desde windows nt. útil por familiaridade - resolve-dnsname é mais completo em ps."><td class="num">03</td><td><b>nslookup</b><span>Consulta DNS clássica</span></td><td>Ferramenta interativa disponível no cmd desde Windows NT.</td><td>Útil por familiaridade - Resolve-DnsName é mais completo em PS.</td></tr><tr class="cmd-row" data-search="dns e resolução de nomes get-dnsclientserveraddress dns por interface mostra servidores dns configurados por adaptador. importante verificar por interface - redes diferentes podem ter dns diferentes."><td class="num">04</td><td><b>Get-DnsClientServerAddress</b><span>DNS por interface</span></td><td>Mostra servidores DNS configurados por adaptador.</td><td>Importante verificar por interface - redes diferentes podem ter DNS diferentes.</td></tr><tr class="cmd-row" data-search="dns e resolução de nomes ipconfig /flushdns limpar cache dns remove entradas em cache que podem estar obsoletas. use após alterações em dns, mudança de ip ou erros de resolução."><td class="num">05</td><td><b>ipconfig /flushdns</b><span>Limpar cache DNS</span></td><td>Remove entradas em cache que podem estar obsoletas.</td><td>Use após alterações em DNS, mudança de IP ou erros de resolução.</td></tr><tr class="cmd-row" data-search="dns e resolução de nomes hosts arquivo hosts local resolução local que tem precedência sobre dns. útil em labs para simular hostnames sem servidor dns."><td class="num">06</td><td><b>hosts</b><span>Arquivo hosts local</span></td><td>Resolução local que tem precedência sobre DNS.</td><td>Útil em labs para simular hostnames sem servidor DNS.</td></tr><tr class="cmd-row" data-search="dns e resolução de nomes get-dnsserver dns server local gerencia servidor dns instalado no windows server. requer módulo rsat-dns-server ou windows server com função dns."><td class="num">07</td><td><b>Get-DnsServer</b><span>DNS Server local</span></td><td>Gerencia servidor DNS instalado no Windows Server.</td><td>Requer módulo RSAT-DNS-Server ou Windows Server com função DNS.</td></tr><tr class="cmd-row" data-search="dns e resolução de nomes resolve-dnsname -type ptr resolução reversa resolve ip para nome via registro ptr. útil para validar configuração de reverse dns em logs de servidor."><td class="num">08</td><td><b>Resolve-DnsName -Type PTR</b><span>Resolução reversa</span></td><td>Resolve IP para nome via registro PTR.</td><td>Útil para validar configuração de reverse DNS em logs de servidor.</td></tr></tbody></table></div>
    </section>
<section class="section" id="portas">
      <div class="section-title"><div><span class="section-kicker">🔌 Tema 05</span><h2>Portas, Sockets e Serviços em Escuta</h2><p>Identificação de portas abertas, conexões ativas e processos associados no Windows.</p></div><button class="copy-section" data-target="code-portas">Copiar bloco</button></div>
      <div class="terminal"><div class="bar"><span></span><span></span><span></span><b>comandos-portas.ps1</b></div><pre><code id="code-portas"><span class="ps-comment"># 01. Portas abertas com processo - lista TCP/UDP em escuta com PID e executável.</span>
<span class="ps-cmd">netstat</span> <span class="ps-param">-ano</span>
<span class="ps-cmd">Get-NetTCPConnection</span> <span class="ps-param">-State</span> Listen<span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> LocalAddress,LocalPort,State,OwningProcess

<span class="ps-comment"># 02. Identificar processo dono de porta - cruza PID com nome do processo.</span>
<span class="ps-cmd">netstat</span> <span class="ps-param">-ano</span><span class="ps-pipe"> | </span><span class="ps-cmd">findstr</span> :443
<span class="ps-cmd">Get-Process</span> <span class="ps-param">-Id</span> ((<span class="ps-cmd">Get-NetTCPConnection</span> <span class="ps-param">-LocalPort</span> 443 <span class="ps-param">-ErrorAction</span> SilentlyContinue).OwningProcess)

<span class="ps-comment"># 03. Conexões estabelecidas - mostra conexões ativas e endpoints remotos.</span>
<span class="ps-cmd">netstat</span> <span class="ps-param">-an</span><span class="ps-pipe"> | </span><span class="ps-cmd">findstr</span> ESTABLISHED
<span class="ps-cmd">Get-NetTCPConnection</span> <span class="ps-param">-State</span> Established<span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> LocalAddress,LocalPort,RemoteAddress,RemotePort,OwningProcess

<span class="ps-comment"># 04. Estatísticas TCP/UDP - contadores de segmentos, erros e retransmissões.</span>
<span class="ps-cmd">netstat</span> <span class="ps-param">-s</span> <span class="ps-param">-p</span> tcp
<span class="ps-cmd">netstat</span> <span class="ps-param">-s</span> <span class="ps-param">-p</span> udp
<span class="ps-cmd">Get-NetTCPSetting</span>

<span class="ps-comment"># 05. Estado de serviços Windows - status de serviços de rede.</span>
<span class="ps-cmd">Get-Service</span><span class="ps-pipe"> | </span><span class="ps-cmd">Where-Object</span>{<span class="ps-var">$_.Status</span> <span class="ps-param">-eq</span> <span class="ps-str">&#x27;Running&#x27;</span>}<span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> DisplayName,Name,Status
<span class="ps-cmd">Get-Service</span> <span class="ps-param">-Name</span> <span class="ps-str">&quot;W32Time&quot;</span>,<span class="ps-str">&quot;WinRM&quot;</span>,<span class="ps-str">&quot;DHCP&quot;</span>,<span class="ps-str">&quot;DNS&quot;</span>

<span class="ps-comment"># 06. Iniciar, parar e reiniciar serviços [Admin].</span>
<span class="ps-cmd">Start-Service</span> <span class="ps-str">&quot;WinRM&quot;</span>
<span class="ps-cmd">Stop-Service</span> <span class="ps-str">&quot;Spooler&quot;</span>
<span class="ps-cmd">Restart-Service</span> <span class="ps-str">&quot;W32Time&quot;</span>
sc.exe start wuauserv

<span class="ps-comment"># 07. Varredura de portas locais autorizada - via PowerShell ou nmap.</span>
1..1024<span class="ps-pipe"> | </span><span class="ps-cmd">ForEach-Object</span> {
    <span class="ps-var">$t</span>=<span class="ps-cmd">New-Object</span> <span class="ps-cmd">Net</span>.Sockets.TcpClient
    Try{<span class="ps-var">$t.Connect</span>(<span class="ps-str">&quot;127.0.0.1&quot;</span>,<span class="ps-var">$_</span>);<span class="ps-cmd">Write-Host</span> <span class="ps-str">&quot;Porta \${_}: ABERTA&quot;</span>;}Catch{}
    <span class="ps-var">$t.Close</span>()}
nmap <span class="ps-param">-sV</span> 127.0.0.1<span class="ps-comment">                             # requer nmap for Windows</span>

<span class="ps-comment"># 08. Monitoramento contínuo de conexões.</span>
while(<span class="ps-var">$true</span>){<span class="ps-cmd">Get-NetTCPConnection</span> <span class="ps-param">-State</span> Established<span class="ps-pipe"> | </span><span class="ps-cmd">Measure-Object</span>; <span class="ps-cmd">Start-Sleep</span> 2}</code></pre></div>
      <div class="details-card"><h3>Mapa rápido de uso</h3><table><thead><tr><th>#</th><th>Comando</th><th>Finalidade</th><th>Aplicação prática</th></tr></thead><tbody><tr class="cmd-row" data-search="portas, sockets e serviços em escuta netstat -ano / get-nettcpconnection portas abertas lista portas tcp/udp em escuta com pid. essencial para auditoria de superfície de ataque e troubleshooting."><td class="num">01</td><td><b>netstat -ano / Get-NetTCPConnection</b><span>Portas abertas</span></td><td>Lista portas TCP/UDP em escuta com PID.</td><td>Essencial para auditoria de superfície de ataque e troubleshooting.</td></tr><tr class="cmd-row" data-search="portas, sockets e serviços em escuta get-process + get-nettcpconnection processo por porta identifica qual processo está usando determinada porta. equivalente ao lsof -i do linux."><td class="num">02</td><td><b>Get-Process + Get-NetTCPConnection</b><span>Processo por porta</span></td><td>Identifica qual processo está usando determinada porta.</td><td>Equivalente ao lsof -i do Linux.</td></tr><tr class="cmd-row" data-search="portas, sockets e serviços em escuta get-nettcpconnection -state established conexões ativas mostra todas as conexões estabelecidas com endpoints. útil para identificar comunicações inesperadas ou persistência de malware."><td class="num">03</td><td><b>Get-NetTCPConnection -State Established</b><span>Conexões ativas</span></td><td>Mostra todas as conexões estabelecidas com endpoints.</td><td>Útil para identificar comunicações inesperadas ou persistência de malware.</td></tr><tr class="cmd-row" data-search="portas, sockets e serviços em escuta netstat -s estatísticas tcp/udp contadores de segmentos, erros e retransmissões. use para identificar degradação de rede por retransmissões excessivas."><td class="num">04</td><td><b>netstat -s</b><span>Estatísticas TCP/UDP</span></td><td>Contadores de segmentos, erros e retransmissões.</td><td>Use para identificar degradação de rede por retransmissões excessivas.</td></tr><tr class="cmd-row" data-search="portas, sockets e serviços em escuta get-service estado de serviços lista todos os serviços e seus estados. primeiro passo para diagnosticar serviços de rede parados."><td class="num">05</td><td><b>Get-Service</b><span>Estado de serviços</span></td><td>Lista todos os serviços e seus estados.</td><td>Primeiro passo para diagnosticar serviços de rede parados.</td></tr><tr class="cmd-row" data-search="portas, sockets e serviços em escuta start/stop/restart-service controlar serviços inicia, para e reinicia serviços windows. use em scripts de manutenção e automação de deployment."><td class="num">06</td><td><b>Start/Stop/Restart-Service</b><span>Controlar serviços</span></td><td>Inicia, para e reinicia serviços Windows.</td><td>Use em scripts de manutenção e automação de deployment.</td></tr><tr class="cmd-row" data-search="portas, sockets e serviços em escuta powershell port scan / nmap varredura local descobre portas abertas no host ou rede local. somente em ambientes próprios ou com autorização explícita."><td class="num">07</td><td><b>PowerShell port scan / nmap</b><span>Varredura local</span></td><td>Descobre portas abertas no host ou rede local.</td><td>Somente em ambientes próprios ou com autorização explícita.</td></tr><tr class="cmd-row" data-search="portas, sockets e serviços em escuta loop get-nettcpconnection monitoramento contínuo acompanha abertura e fechamento de conexões. útil durante testes de aplicação e análise de comportamento de rede."><td class="num">08</td><td><b>Loop Get-NetTCPConnection</b><span>Monitoramento contínuo</span></td><td>Acompanha abertura e fechamento de conexões.</td><td>Útil durante testes de aplicação e análise de comportamento de rede.</td></tr></tbody></table></div>
    </section>
<section class="section" id="firewall">
      <div class="section-title"><div><span class="section-kicker">🧱 Tema 06</span><h2>Firewall e Segurança de Rede</h2><p>Gerenciamento do Windows Firewall (Defender Firewall) via PowerShell e netsh, além de IPSec e controle de tráfego.</p></div><button class="copy-section" data-target="code-firewall">Copiar bloco</button></div>
      <div class="terminal"><div class="bar"><span></span><span></span><span></span><b>comandos-firewall.ps1 [Admin]</b></div><pre><code id="code-firewall"><span class="ps-comment"># 01. Estado do Firewall - perfis Domínio, Privado e Público [Admin].</span>
<span class="ps-cmd">Get-NetFirewallProfile</span><span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> Name,Enabled,DefaultInboundAction,DefaultOutboundAction
<span class="ps-cmd">netsh</span> advfirewall show allprofiles

<span class="ps-comment"># 02. Listar regras de entrada e saída.</span>
<span class="ps-cmd">Get-NetFirewallRule</span><span class="ps-pipe"> | </span><span class="ps-cmd">Where-Object</span>{<span class="ps-var">$_.Enabled</span> <span class="ps-param">-eq</span> <span class="ps-str">&#x27;True&#x27;</span>}<span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> DisplayName,Direction,Action,Profile
<span class="ps-cmd">Get-NetFirewallRule</span> <span class="ps-param">-Direction</span> Inbound <span class="ps-param">-Action</span> Allow<span class="ps-pipe"> | </span><span class="ps-cmd">Format-Table</span> DisplayName,Enabled

<span class="ps-comment"># 03. Criar regra de entrada - liberar porta específica [Admin].</span>
<span class="ps-cmd">New-NetFirewallRule</span> <span class="ps-param">-DisplayName</span> <span class="ps-str">&quot;Permitir RDP 3389&quot;</span> <span class="ps-param">-Direction</span> Inbound <span class="ps-param">-Protocol</span> TCP <span class="ps-param">-LocalPort</span> 3389 <span class="ps-param">-Action</span> Allow
<span class="ps-cmd">netsh</span> advfirewall firewall add rule name=<span class="ps-str">&quot;SSH Entrada&quot;</span> protocol=TCP dir=in localport=22 action=allow

<span class="ps-comment"># 04. Criar regra de saída - bloquear saída para destino [Admin].</span>
<span class="ps-cmd">New-NetFirewallRule</span> <span class="ps-param">-DisplayName</span> <span class="ps-str">&quot;Bloquear porta 23 saída&quot;</span> <span class="ps-param">-Direction</span> Outbound <span class="ps-param">-Protocol</span> TCP <span class="ps-param">-RemotePort</span> 23 <span class="ps-param">-Action</span> Block

<span class="ps-comment"># 05. Remover regra existente [Admin].</span>
<span class="ps-cmd">Remove-NetFirewallRule</span> <span class="ps-param">-DisplayName</span> <span class="ps-str">&quot;Permitir RDP 3389&quot;</span>
<span class="ps-cmd">netsh</span> advfirewall firewall delete rule name=<span class="ps-str">&quot;SSH Entrada&quot;</span>

<span class="ps-comment"># 06. Habilitar e conferir o Firewall por perfil [Admin].</span>
<span class="ps-cmd">Set-NetFirewallProfile</span> <span class="ps-param">-Profile</span> Domain,Public,Private <span class="ps-param">-Enabled</span> True
<span class="ps-cmd">netsh</span> advfirewall set allprofiles state on
<span class="ps-cmd">netsh</span> advfirewall show allprofiles state<span class="ps-comment">  # conferir o estado de cada perfil</span>

<span class="ps-comment"># 07. Windows Defender - estado e varredura rápida [Admin].</span>
<span class="ps-cmd">Get-MpComputerStatus</span><span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> AntivirusEnabled,RealTimeProtectionEnabled,AMProductVersion
<span class="ps-cmd">Start-MpScan</span> <span class="ps-param">-ScanType</span> QuickScan

<span class="ps-comment"># 08. IPSec - políticas de segurança de tráfego.</span>
<span class="ps-cmd">netsh</span> ipsec static show all
<span class="ps-cmd">Get-NetIPsecRule</span><span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> DisplayName,Enabled,Mode</code></pre></div>
      <div class="details-card"><h3>Mapa rápido de uso</h3><table><thead><tr><th>#</th><th>Comando</th><th>Finalidade</th><th>Aplicação prática</th></tr></thead><tbody><tr class="cmd-row" data-search="firewall e segurança de rede get-netfirewallprofile estado do firewall mostra estado e política padrão de cada perfil. o perfil ativo muda conforme tipo de rede - verifique antes de aplicar regras."><td class="num">01</td><td><b>Get-NetFirewallProfile</b><span>Estado do Firewall</span></td><td>Mostra estado e política padrão de cada perfil.</td><td>O perfil ativo muda conforme tipo de rede - verifique antes de aplicar regras.</td></tr><tr class="cmd-row" data-search="firewall e segurança de rede get-netfirewallrule listar regras lista todas as regras ativas com direção e ação. use -direction e -action para filtrar e auditar regras específicas."><td class="num">02</td><td><b>Get-NetFirewallRule</b><span>Listar regras</span></td><td>Lista todas as regras ativas com direção e ação.</td><td>Use -Direction e -Action para filtrar e auditar regras específicas.</td></tr><tr class="cmd-row" data-search="firewall e segurança de rede new-netfirewallrule (inbound) regra de entrada cria regra para permitir ou bloquear tráfego entrante. especifique -profile para limitar o escopo ao perfil correto."><td class="num">03</td><td><b>New-NetFirewallRule (Inbound)</b><span>Regra de entrada</span></td><td>Cria regra para permitir ou bloquear tráfego entrante.</td><td>Especifique -Profile para limitar o escopo ao perfil correto.</td></tr><tr class="cmd-row" data-search="firewall e segurança de rede new-netfirewallrule (outbound) regra de saída controla tráfego saindo da máquina. útil para bloquear protocolos inseguros como telnet e ftp."><td class="num">04</td><td><b>New-NetFirewallRule (Outbound)</b><span>Regra de saída</span></td><td>Controla tráfego saindo da máquina.</td><td>Útil para bloquear protocolos inseguros como Telnet e FTP.</td></tr><tr class="cmd-row" data-search="firewall e segurança de rede remove-netfirewallrule remover regra remove regra por nome ou identificador. verifique o displayname exato antes de remover - nomes podem ser similares."><td class="num">05</td><td><b>Remove-NetFirewallRule</b><span>Remover regra</span></td><td>Remove regra por nome ou identificador.</td><td>Verifique o DisplayName exato antes de remover - nomes podem ser similares.</td></tr><tr class="cmd-row" data-search="firewall e segurança de rede set-netfirewallprofile -enabled habilitar/desabilitar controla estado do firewall por perfil. nunca desabilitar em produção - use regras permissivas se necessário."><td class="num">06</td><td><b>Set-NetFirewallProfile -Enabled</b><span>Habilitar/Desabilitar</span></td><td>Controla estado do firewall por perfil.</td><td>Nunca desabilitar em produção - use regras permissivas se necessário.</td></tr><tr class="cmd-row" data-search="firewall e segurança de rede get-mpcomputerstatus windows defender verifica estado do antivírus e proteção em tempo real. use em scripts de conformidade e inventário de segurança."><td class="num">07</td><td><b>Get-MpComputerStatus</b><span>Windows Defender</span></td><td>Verifica estado do antivírus e proteção em tempo real.</td><td>Use em scripts de conformidade e inventário de segurança.</td></tr><tr class="cmd-row" data-search="firewall e segurança de rede get-netipsecrule ipsec lista políticas de ipsec configuradas no sistema. relevante em ambientes corporativos com autenticação mútua de hosts."><td class="num">08</td><td><b>Get-NetIPsecRule</b><span>IPSec</span></td><td>Lista políticas de IPSec configuradas no sistema.</td><td>Relevante em ambientes corporativos com autenticação mútua de hosts.</td></tr></tbody></table></div>
    </section>
<section class="section" id="captura">
      <div class="section-title"><div><span class="section-kicker">📦 Tema 07</span><h2>Captura e Análise de Pacotes</h2><p>Ferramentas nativas e externas para captura de tráfego, geração de PCAP e análise de protocolos no Windows.</p></div><button class="copy-section" data-target="code-captura">Copiar bloco</button></div>
      <div class="terminal"><div class="bar"><span></span><span></span><span></span><b>comandos-captura.ps1 [Admin]</b></div><pre><code id="code-captura"><span class="ps-comment"># 01. Captura nativa com netsh (ETW) - gera .etl convertível para PCAP [Admin].</span>
<span class="ps-cmd">netsh</span> trace start capture=yes tracefile=C:\\captura.etl maxsize=500
<span class="ps-comment"># (reproduzir o problema)</span>
<span class="ps-cmd">netsh</span> trace stop

<span class="ps-comment"># 02. Converter .etl para .pcap - requer etl2pcapng (github.com/microsoft/etl2pcapng).</span>
<span class="ps-cmd">etl2pcapng.exe</span> C:\\captura.etl C:\\captura.pcap

<span class="ps-comment"># 03. Captura com PowerShell (Windows 10 2018+) [Admin].</span>
<span class="ps-cmd">New-NetEventSession</span> <span class="ps-param">-Name</span> <span class="ps-str">&quot;Lab&quot;</span> <span class="ps-param">-LocalFilePath</span> <span class="ps-str">&quot;C:\\lab.etl&quot;</span> <span class="ps-param">-CaptureMode</span> SaveToFile
<span class="ps-cmd">Add-NetEventPacketCaptureProvider</span> <span class="ps-param">-SessionName</span> <span class="ps-str">&quot;Lab&quot;</span> <span class="ps-param">-Level</span> 4 <span class="ps-param">-CaptureType</span> BothPhysicalAndSwitch
<span class="ps-cmd">Start-NetEventSession</span> <span class="ps-str">&quot;Lab&quot;</span>
<span class="ps-comment"># (reproduzir o problema)</span>
<span class="ps-cmd">Stop-NetEventSession</span> <span class="ps-str">&quot;Lab&quot;</span>
<span class="ps-cmd">Remove-NetEventSession</span> <span class="ps-str">&quot;Lab&quot;</span>

<span class="ps-comment"># 04. Wireshark para Windows - captura e análise com interface gráfica.</span>
<span class="ps-comment"># Download: wireshark.org - instala npcap automaticamente</span>
<span class="ps-comment"># Linha de comando (tshark):</span>
<span class="ps-cmd">tshark</span> <span class="ps-param">-i</span> <span class="ps-str">&quot;Ethernet&quot;</span> <span class="ps-param">-w</span> C:\\captura.pcap
<span class="ps-cmd">tshark</span> <span class="ps-param">-r</span> C:\\captura.pcap <span class="ps-param">-Y</span> <span class="ps-str">&quot;dns&quot;</span> <span class="ps-param">-T</span> fields <span class="ps-param">-e</span> dns.qry.name

<span class="ps-comment"># 05. Filtros Wireshark úteis para Windows - aplicar em display filter.</span>
<span class="ps-comment"># ARP:       arp</span>
<span class="ps-comment"># DNS:       dns</span>
<span class="ps-comment"># EAPOL:     eapol</span>
<span class="ps-comment"># ICMP:      icmp</span>
<span class="ps-comment"># SMB:       smb || smb2</span>
<span class="ps-comment"># Kerberos:  kerberos</span>
<span class="ps-comment"># HTTP:      http</span>
<span class="ps-comment"># TCP RST:   tcp.flags.reset==1</span>

<span class="ps-comment"># 06. pktmon - capturador nativo moderno (Windows 10 2004+) [Admin].</span>
<span class="ps-cmd">pktmon</span> filter add -p 443<span class="ps-comment">                          # antes de iniciar: filtrar só a porta 443</span>
<span class="ps-cmd">pktmon</span> start --capture --file C:\\<span class="ps-cmd">pktmon</span>.etl
<span class="ps-comment"># (reproduzir o problema)</span>
<span class="ps-cmd">pktmon</span> stop
<span class="ps-cmd">pktmon</span> etl2pcap C:\\pktmon.etl -o C:\\pktmon.pcapng<span class="ps-comment">   # converter para pcapng (em versões antigas: pktmon pcapng)</span>

<span class="ps-comment"># 07. Monitoramento de banda por interface [Admin].</span>
<span class="ps-cmd">Get-NetAdapterStatistics</span> <span class="ps-param">-Name</span> <span class="ps-str">&quot;Ethernet&quot;</span><span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> ReceivedBytes,SentBytes
while(<span class="ps-var">$true</span>){<span class="ps-cmd">Get-NetAdapterStatistics</span> <span class="ps-str">&quot;Ethernet&quot;</span><span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> ReceivedBytes,SentBytes; <span class="ps-cmd">Start-Sleep</span> 2}

<span class="ps-comment"># 08. Análise de tráfego por processo - requer sysinternals TCPView ou Process Monitor.</span>
<span class="ps-comment"># TCPView:      live.sysinternals.com/Tcpview.exe</span>
<span class="ps-comment"># Process Monitor: live.sysinternals.com/Procmon.exe</span>
<span class="ps-comment"># NetworkMon:   microsoft.com/en-us/download/details.aspx?id=4865</span></code></pre></div>
      <div class="details-card"><h3>Mapa rápido de uso</h3><table><thead><tr><th>#</th><th>Comando</th><th>Finalidade</th><th>Aplicação prática</th></tr></thead><tbody><tr class="cmd-row" data-search="captura e análise de pacotes netsh trace start captura etw nativa captura tráfego em formato etl sem instalar nada. disponível em todos os windows 7+ - ideal para ambientes sem wireshark."><td class="num">01</td><td><b>netsh trace start</b><span>Captura ETW nativa</span></td><td>Captura tráfego em formato ETL sem instalar nada.</td><td>Disponível em todos os Windows 7+ - ideal para ambientes sem Wireshark.</td></tr><tr class="cmd-row" data-search="captura e análise de pacotes etl2pcapng converter etl → pcap converte captura nativa para formato pcap do wireshark. ferramenta oficial microsoft - download em github.com/microsoft/etl2pcapng."><td class="num">02</td><td><b>etl2pcapng</b><span>Converter ETL → PCAP</span></td><td>Converte captura nativa para formato PCAP do Wireshark.</td><td>Ferramenta oficial Microsoft - download em github.com/microsoft/etl2pcapng.</td></tr><tr class="cmd-row" data-search="captura e análise de pacotes new-neteventsession captura powershell sessão de captura etw completa via powershell. permite captura em servidores headless sem interface gráfica."><td class="num">03</td><td><b>New-NetEventSession</b><span>Captura PowerShell</span></td><td>Sessão de captura ETW completa via PowerShell.</td><td>Permite captura em servidores headless sem interface gráfica.</td></tr><tr class="cmd-row" data-search="captura e análise de pacotes tshark wireshark cli análise de pcap e captura em linha de comando. instale wireshark - tshark é incluído automaticamente."><td class="num">04</td><td><b>tshark</b><span>Wireshark CLI</span></td><td>Análise de PCAP e captura em linha de comando.</td><td>Instale Wireshark - tshark é incluído automaticamente.</td></tr><tr class="cmd-row" data-search="captura e análise de pacotes filtros wireshark display filters filtros específicos para protocolos windows (smb, kerberos). smb2 é essencial em ambientes windows - inclui file server e ad."><td class="num">05</td><td><b>Filtros Wireshark</b><span>Display filters</span></td><td>Filtros específicos para protocolos Windows (SMB, Kerberos).</td><td>smb2 é essencial em ambientes Windows - inclui File Server e AD.</td></tr><tr class="cmd-row" data-search="captura e análise de pacotes pktmon capturador moderno captura e filtra tráfego nativa com saída em pcapng. disponível a partir do windows 10 2004 - nativo, sem instalação adicional."><td class="num">06</td><td><b>pktmon</b><span>Capturador moderno</span></td><td>Captura e filtra tráfego nativa com saída em PCAPNG.</td><td>Disponível a partir do Windows 10 2004 - nativo, sem instalação adicional.</td></tr><tr class="cmd-row" data-search="captura e análise de pacotes get-netadapterstatistics banda por interface mostra bytes enviados/recebidos por adaptador. use em loop para monitorar taxa de transferência em tempo real."><td class="num">07</td><td><b>Get-NetAdapterStatistics</b><span>Banda por interface</span></td><td>Mostra bytes enviados/recebidos por adaptador.</td><td>Use em loop para monitorar taxa de transferência em tempo real.</td></tr><tr class="cmd-row" data-search="captura e análise de pacotes tcpview / process monitor sysinternals visualização gráfica de conexões por processo. ferramentas gratuitas microsoft - essenciais para troubleshooting avançado."><td class="num">08</td><td><b>TCPView / Process Monitor</b><span>Sysinternals</span></td><td>Visualização gráfica de conexões por processo.</td><td>Ferramentas gratuitas Microsoft - essenciais para troubleshooting avançado.</td></tr></tbody></table></div>
    </section>
<section class="section" id="wifi">
      <div class="section-title"><div><span class="section-kicker">📶 Tema 08</span><h2>Wi-Fi e Interfaces Sem Fio</h2><p>Gerenciamento de interfaces wireless, redes salvas, perfis e diagnóstico de conectividade sem fio no Windows.</p></div><button class="copy-section" data-target="code-wifi">Copiar bloco</button></div>
      <div class="terminal"><div class="bar"><span></span><span></span><span></span><b>comandos-wifi.ps1</b></div><pre><code id="code-wifi"><span class="ps-comment"># 01. Listar redes Wi-Fi visíveis - escanear SSIDs próximos.</span>
<span class="ps-cmd">netsh</span> wlan show networks mode=bssid
<span class="ps-cmd">Get-NetAdapter</span> <span class="ps-param">-Name</span> <span class="ps-str">&quot;Wi-Fi&quot;</span><span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> Status,LinkSpeed

<span class="ps-comment"># 02. Estado da interface Wi-Fi - informações de conexão atual.</span>
<span class="ps-cmd">netsh</span> wlan show interfaces
<span class="ps-cmd">Get-NetConnectionProfile</span><span class="ps-pipe"> | </span><span class="ps-cmd">Where-Object</span>{<span class="ps-var">$_.InterfaceAlias</span> <span class="ps-param">-like</span> <span class="ps-str">&quot;*Wi*&quot;</span>}

<span class="ps-comment"># 03. Listar perfis salvos - todas as redes Wi-Fi conhecidas.</span>
<span class="ps-cmd">netsh</span> wlan show profiles
<span class="ps-cmd">Get-WifiProfile</span><span class="ps-comment">  # módulo WiFiProfileManagement (opcional)</span>

<span class="ps-comment"># 04. Ver senha de rede salva [Admin].</span>
<span class="ps-cmd">netsh</span> wlan show profile name=<span class="ps-str">&quot;NomeDaRede&quot;</span> key=clear
<span class="ps-comment"># Campo &quot;Conteúdo da chave&quot; exibe a senha em texto claro</span>

<span class="ps-comment"># 05. Conectar e desconectar de redes Wi-Fi.</span>
<span class="ps-cmd">netsh</span> wlan connect name=<span class="ps-str">&quot;NomeDaRede&quot;</span>
<span class="ps-cmd">netsh</span> wlan disconnect

<span class="ps-comment"># 06. Exportar e importar perfis Wi-Fi [Admin].</span>
<span class="ps-cmd">netsh</span> wlan export profile name=<span class="ps-str">&quot;NomeDaRede&quot;</span> folder=C:\\Perfis\\
<span class="ps-cmd">netsh</span> wlan add profile filename=<span class="ps-str">&quot;C:\\Perfis\\NomeDaRede.xml&quot;</span>

<span class="ps-comment"># 07. Criar ponto de acesso (Hosted Network) [Admin].</span>
<span class="ps-cmd">netsh</span> wlan set hostednetwork mode=allow ssid=<span class="ps-str">&quot;LabHotspot&quot;</span> key=<span class="ps-str">&quot;Senha12345!&quot;</span>
<span class="ps-cmd">netsh</span> wlan start hostednetwork
<span class="ps-cmd">netsh</span> wlan stop hostednetwork
<span class="ps-cmd">netsh</span> wlan show hostednetwork

<span class="ps-comment"># 08. Relatório de diagnóstico Wi-Fi - histórico de conexões [Admin].</span>
<span class="ps-cmd">netsh</span> wlan show wlanreport
<span class="ps-comment"># Relatório HTML em: C:\\ProgramData\\Microsoft\\Windows\\WlanReport\\wlan-report-latest.html</span>
<span class="ps-cmd">Start-Process</span> <span class="ps-str">&quot;C:\\ProgramData\\Microsoft\\Windows\\WlanReport\\wlan-report-latest.html&quot;</span></code></pre></div>
      <div class="details-card"><h3>Mapa rápido de uso</h3><table><thead><tr><th>#</th><th>Comando</th><th>Finalidade</th><th>Aplicação prática</th></tr></thead><tbody><tr class="cmd-row" data-search="wi-fi e interfaces sem fio netsh wlan show networks escanear redes lista ssids, bssids, protocolos e sinal de redes próximas. use mode=bssid para ver todos os aps incluindo multi-bssid."><td class="num">01</td><td><b>netsh wlan show networks</b><span>Escanear redes</span></td><td>Lista SSIDs, BSSIDs, protocolos e sinal de redes próximas.</td><td>Use mode=bssid para ver todos os APs incluindo multi-BSSID.</td></tr><tr class="cmd-row" data-search="wi-fi e interfaces sem fio netsh wlan show interfaces estado wi-fi mostra ssid conectado, bssid, canal, sinal e autenticação. inclui força do sinal em % - útil para diagnóstico de desconexões."><td class="num">02</td><td><b>netsh wlan show interfaces</b><span>Estado Wi-Fi</span></td><td>Mostra SSID conectado, BSSID, canal, sinal e autenticação.</td><td>Inclui força do sinal em % - útil para diagnóstico de desconexões.</td></tr><tr class="cmd-row" data-search="wi-fi e interfaces sem fio netsh wlan show profiles redes salvas lista todos os perfis de redes wi-fi armazenados. use para auditoria de redes conhecidas e limpeza de perfis antigos."><td class="num">03</td><td><b>netsh wlan show profiles</b><span>Redes salvas</span></td><td>Lista todos os perfis de redes Wi-Fi armazenados.</td><td>Use para auditoria de redes conhecidas e limpeza de perfis antigos.</td></tr><tr class="cmd-row" data-search="wi-fi e interfaces sem fio netsh wlan show profile key=clear ver senha salva exibe a senha armazenada de um perfil wi-fi. requer admin. use para recuperar senhas sem acessar o roteador."><td class="num">04</td><td><b>netsh wlan show profile key=clear</b><span>Ver senha salva</span></td><td>Exibe a senha armazenada de um perfil Wi-Fi.</td><td>Requer admin. Use para recuperar senhas sem acessar o roteador.</td></tr><tr class="cmd-row" data-search="wi-fi e interfaces sem fio netsh wlan connect/disconnect gerenciar conexão conecta a uma rede salva ou desconecta a atual. útil em scripts de automação de conexão por horário ou condição."><td class="num">05</td><td><b>netsh wlan connect/disconnect</b><span>Gerenciar conexão</span></td><td>Conecta a uma rede salva ou desconecta a atual.</td><td>Útil em scripts de automação de conexão por horário ou condição.</td></tr><tr class="cmd-row" data-search="wi-fi e interfaces sem fio netsh wlan export/add profile backup de perfis exporta configuração de rede para xml e reimporta. use para migrar perfis de rede entre máquinas ou fazer backup."><td class="num">06</td><td><b>netsh wlan export/add profile</b><span>Backup de perfis</span></td><td>Exporta configuração de rede para XML e reimporta.</td><td>Use para migrar perfis de rede entre máquinas ou fazer backup.</td></tr><tr class="cmd-row" data-search="wi-fi e interfaces sem fio netsh wlan hostednetwork ponto de acesso cria um ap virtual compartilhando a conexão. substituído pelo mobile hotspot no windows 10/11 - ainda funciona no server."><td class="num">07</td><td><b>netsh wlan hostednetwork</b><span>Ponto de acesso</span></td><td>Cria um AP virtual compartilhando a conexão.</td><td>Substituído pelo Mobile Hotspot no Windows 10/11 - ainda funciona no Server.</td></tr><tr class="cmd-row" data-search="wi-fi e interfaces sem fio netsh wlan show wlanreport relatório wi-fi gera relatório html com histórico de conexões e falhas. excelente para diagnosticar desconexões intermitentes com dados históricos."><td class="num">08</td><td><b>netsh wlan show wlanreport</b><span>Relatório Wi-Fi</span></td><td>Gera relatório HTML com histórico de conexões e falhas.</td><td>Excelente para diagnosticar desconexões intermitentes com dados históricos.</td></tr></tbody></table></div>
    </section>
<section class="section" id="compartilhamento">
      <div class="section-title"><div><span class="section-kicker">🖧 Tema 09</span><h2>Compartilhamento, SMB e Active Directory</h2><p>Gerenciamento de compartilhamentos de rede, recursos SMB, sessões e integração com Active Directory.</p></div><button class="copy-section" data-target="code-compartilhamento">Copiar bloco</button></div>
      <div class="terminal"><div class="bar"><span></span><span></span><span></span><b>comandos-compartilhamento.ps1</b></div><pre><code id="code-compartilhamento"><span class="ps-comment"># 01. Listar compartilhamentos locais.</span>
<span class="ps-cmd">net</span> share
<span class="ps-cmd">Get-SmbShare</span><span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> Name,Path,Description

<span class="ps-comment"># 02. Criar e remover compartilhamento [Admin].</span>
<span class="ps-cmd">net</span> share LabShare=C:\\Lab <span class="ps-str">&quot;/grant:$env:USERNAME,CHANGE&quot;</span>
<span class="ps-cmd">New-SmbShare</span> <span class="ps-param">-Name</span> <span class="ps-str">&quot;LabShare&quot;</span> <span class="ps-param">-Path</span> <span class="ps-str">&quot;C:\\Lab&quot;</span> <span class="ps-param">-ChangeAccess</span> <span class="ps-str">&quot;$env:USERDOMAIN\\$env:USERNAME&quot;</span>
<span class="ps-comment"># Evite liberar para todos: "Everyone" se chama "Todos" no Windows em português.</span>
<span class="ps-cmd">Remove-SmbShare</span> <span class="ps-param">-Name</span> <span class="ps-str">&quot;LabShare&quot;</span> <span class="ps-param">-Force</span>

<span class="ps-comment"># 03. Listar sessões e conexões SMB abertas [Admin].</span>
<span class="ps-cmd">net</span> session
<span class="ps-cmd">Get-SmbSession</span><span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> ClientComputerName,ClientUserName,NumOpens
<span class="ps-cmd">Get-SmbConnection</span>

<span class="ps-comment"># 04. Mapear unidade de rede.</span>
<span class="ps-cmd">net</span> use Z: \\\\servidor\\LabShare <span class="ps-param">/persistent:yes</span>
<span class="ps-cmd">New-PSDrive</span> <span class="ps-param">-Name</span> Z <span class="ps-param">-PSProvider</span> FileSystem <span class="ps-param">-Root</span> <span class="ps-str">&quot;\\\\servidor\\LabShare&quot;</span> <span class="ps-param">-Persist</span>

<span class="ps-comment"># 05. Informações de domínio e controlador de domínio.</span>
<span class="ps-cmd">nltest</span> <span class="ps-param">/dsgetdc:dominio</span>.com.br
<span class="ps-cmd">nltest</span> <span class="ps-param">/dclist:dominio</span>.com.br
<span class="ps-cmd">Get-ADDomainController</span> <span class="ps-param">-Filter</span> *<span class="ps-comment">   # módulo RSAT Active Directory</span>

<span class="ps-comment"># 06. Usuários e grupos do AD [requer RSAT].</span>
<span class="ps-cmd">Get-ADUser</span> <span class="ps-param">-Filter</span> *<span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> Name,SamAccountName,Enabled
<span class="ps-cmd">Get-ADGroup</span> <span class="ps-param">-Filter</span> *<span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> Name,GroupCategory
<span class="ps-cmd">Get-ADGroupMember</span> <span class="ps-param">-Identity</span> <span class="ps-str">&quot;Domain Admins&quot;</span>

<span class="ps-comment"># 07. GPO - listar e forçar atualização de políticas.</span>
gpresult <span class="ps-param">/r</span>
gpresult <span class="ps-param">/h</span> C:\\relatorio-gpo.html
gpupdate <span class="ps-param">/force</span>

<span class="ps-comment"># 08. Informações de autenticação Kerberos.</span>
<span class="ps-cmd">klist</span><span class="ps-comment">                      # listar tickets Kerberos</span>
<span class="ps-cmd">klist</span> purge<span class="ps-comment">                # apagar todos os tickets da sessão (serão pedidos novos)</span>
<span class="ps-cmd">Get-WinEvent</span> <span class="ps-param">-LogName</span> Security <span class="ps-param">-FilterXPath</span> <span class="ps-str">&quot;*[System[EventID=4769]]&quot;</span> <span class="ps-param">-MaxEvents</span> 10</code></pre></div>
      <div class="details-card"><h3>Mapa rápido de uso</h3><table><thead><tr><th>#</th><th>Comando</th><th>Finalidade</th><th>Aplicação prática</th></tr></thead><tbody><tr class="cmd-row" data-search="compartilhamento, smb e active directory net share / get-smbshare listar compartilhamentos lista recursos compartilhados localmente via smb. inclui compartilhamentos administrativos (c$, ipc$, admin$)."><td class="num">01</td><td><b>net share / Get-SmbShare</b><span>Listar compartilhamentos</span></td><td>Lista recursos compartilhados localmente via SMB.</td><td>Inclui compartilhamentos administrativos (C$, IPC$, ADMIN$).</td></tr><tr class="cmd-row" data-search="compartilhamento, smb e active directory new-smbshare criar compartilhamento cria compartilhamento com permissões definidas. defina permissões ntfs e de compartilhamento separadamente."><td class="num">02</td><td><b>New-SmbShare</b><span>Criar compartilhamento</span></td><td>Cria compartilhamento com permissões definidas.</td><td>Defina permissões NTFS e de compartilhamento separadamente.</td></tr><tr class="cmd-row" data-search="compartilhamento, smb e active directory get-smbsession sessões abertas lista usuários e computadores conectados via smb. use para auditoria de acesso a compartilhamentos e encerrar sessões."><td class="num">03</td><td><b>Get-SmbSession</b><span>Sessões abertas</span></td><td>Lista usuários e computadores conectados via SMB.</td><td>Use para auditoria de acesso a compartilhamentos e encerrar sessões.</td></tr><tr class="cmd-row" data-search="compartilhamento, smb e active directory net use / new-psdrive mapear unidade conecta unidade de rede mapeada a letra local. use -persist para manter após logoff. exige autenticação no destino."><td class="num">04</td><td><b>net use / New-PSDrive</b><span>Mapear unidade</span></td><td>Conecta unidade de rede mapeada a letra local.</td><td>Use -Persist para manter após logoff. Exige autenticação no destino.</td></tr><tr class="cmd-row" data-search="compartilhamento, smb e active directory nltest / get-addomaincontroller controlador de domínio localiza e lista dcs do domínio. use nltest /dsgetdc quando há suspeita de falha de autenticação."><td class="num">05</td><td><b>nltest / Get-ADDomainController</b><span>Controlador de domínio</span></td><td>Localiza e lista DCs do domínio.</td><td>Use nltest /dsgetdc quando há suspeita de falha de autenticação.</td></tr><tr class="cmd-row" data-search="compartilhamento, smb e active directory get-aduser / get-adgroup objetos do ad consulta usuários e grupos do active directory. requer módulo rsat-ad-powershell - instalável via rsat."><td class="num">06</td><td><b>Get-ADUser / Get-ADGroup</b><span>Objetos do AD</span></td><td>Consulta usuários e grupos do Active Directory.</td><td>Requer módulo RSAT-AD-PowerShell - instalável via RSAT.</td></tr><tr class="cmd-row" data-search="compartilhamento, smb e active directory gpresult / gpupdate políticas de grupo exibe gpos aplicadas e força atualização de políticas. gpresult /h gera relatório html muito mais legível que /r."><td class="num">07</td><td><b>gpresult / gpupdate</b><span>Políticas de grupo</span></td><td>Exibe GPOs aplicadas e força atualização de políticas.</td><td>gpresult /h gera relatório HTML muito mais legível que /r.</td></tr><tr class="cmd-row" data-search="compartilhamento, smb e active directory klist tickets kerberos lista e gerencia tickets de autenticação kerberos. use klist purge quando houver erros de autenticação após mudança de senha."><td class="num">08</td><td><b>klist</b><span>Tickets Kerberos</span></td><td>Lista e gerencia tickets de autenticação Kerberos.</td><td>Use klist purge quando houver erros de autenticação após mudança de senha.</td></tr></tbody></table></div>
    </section>
<section class="section" id="servicos">
      <div class="section-title"><div><span class="section-kicker">🧰 Tema 10</span><h2>Serviços de Rede, Agendamento e Processos</h2><p>Gestão de serviços, tarefas agendadas, WinRM, SSH nativo e administração remota no Windows.</p></div><button class="copy-section" data-target="code-servicos">Copiar bloco</button></div>
      <div class="terminal"><div class="bar"><span></span><span></span><span></span><b>comandos-servicos.ps1</b></div><pre><code id="code-servicos"><span class="ps-comment"># 01. WinRM - habilitar gerenciamento remoto PowerShell [Admin].</span>
<span class="ps-cmd">Enable-PSRemoting</span> <span class="ps-param">-Force</span>
winrm quickconfig
<span class="ps-cmd">Test-WSMan</span> <span class="ps-param">-ComputerName</span> servidor01

<span class="ps-comment"># 02. Executar comando remoto via WinRM.</span>
<span class="ps-cmd">Invoke-Command</span> <span class="ps-param">-ComputerName</span> servidor01 <span class="ps-param">-ScriptBlock</span> {<span class="ps-cmd">Get-NetIPAddress</span>}
<span class="ps-cmd">Enter-PSSession</span> <span class="ps-param">-ComputerName</span> servidor01

<span class="ps-comment"># 03. SSH nativo no Windows (OpenSSH) [Admin].</span>
<span class="ps-cmd">Add-WindowsCapability</span> <span class="ps-param">-Online</span> <span class="ps-param">-Name</span> OpenSSH.Server~~~~0.0.1.0
<span class="ps-cmd">Start-Service</span> sshd
<span class="ps-cmd">Set-Service</span> <span class="ps-param">-Name</span> sshd <span class="ps-param">-StartupType</span> Automatic
ssh usuario@192.168.1.10

<span class="ps-comment"># 04. DHCP Server no Windows Server [Admin].</span>
<span class="ps-cmd">Get-DhcpServerv4Scope</span>
<span class="ps-cmd">Get-DhcpServerv4Lease</span> <span class="ps-param">-ScopeId</span> 192.168.1.0
<span class="ps-cmd">Add-DhcpServerv4Reservation</span> <span class="ps-param">-ScopeId</span> 192.168.1.0 <span class="ps-param">-IPAddress</span> 192.168.1.50 <span class="ps-param">-ClientId</span> <span class="ps-str">&quot;AA:BB:CC:DD:EE:FF&quot;</span> <span class="ps-param">-Description</span> <span class="ps-str">&quot;Impressora&quot;</span>

<span class="ps-comment"># 05. NTP - sincronização de hora.</span>
<span class="ps-cmd">w32tm</span> <span class="ps-param">/query</span> <span class="ps-param">/status</span>
<span class="ps-cmd">w32tm</span> <span class="ps-param">/config</span> <span class="ps-param">/manualpeerlist:a</span>.ntp.br <span class="ps-param">/syncfromflags:manual</span> <span class="ps-param">/reliable:yes</span> <span class="ps-param">/update</span>
<span class="ps-cmd">Restart-Service</span> w32time

<span class="ps-comment"># 06. IIS - servidor web nativo do Windows [Admin].</span>
<span class="ps-cmd">Get-WebSite</span><span class="ps-comment">                        # listar sites IIS</span>
<span class="ps-cmd">Start-WebSite</span> <span class="ps-param">-Name</span> <span class="ps-str">&quot;Default Web Site&quot;</span>
<span class="ps-cmd">Get-WebBinding</span> <span class="ps-param">-Name</span> <span class="ps-str">&quot;Default Web Site&quot;</span>
iisreset<span class="ps-comment">                             # reiniciar IIS</span>

<span class="ps-comment"># 07. Tarefas agendadas - listar e criar.</span>
<span class="ps-cmd">Get-ScheduledTask</span><span class="ps-pipe"> | </span><span class="ps-cmd">Where-Object</span>{<span class="ps-var">$_.State</span> <span class="ps-param">-eq</span> <span class="ps-str">&#x27;Ready&#x27;</span>}<span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> TaskName,TaskPath
<span class="ps-comment"># Atenção: /MIR espelha a origem e apaga do destino o que não existe nela. Teste antes com /L (só lista).</span>
<span class="ps-cmd">Register-ScheduledTask</span> <span class="ps-param">-TaskName</span> <span class="ps-str">&quot;BackupRede&quot;</span> <span class="ps-param">-Trigger</span> (<span class="ps-cmd">New-ScheduledTaskTrigger</span> <span class="ps-param">-Daily</span> <span class="ps-param">-At</span> <span class="ps-str">&quot;02:00&quot;</span>) <span class="ps-param">-Action</span> (<span class="ps-cmd">New-ScheduledTaskAction</span> <span class="ps-param">-Execute</span> <span class="ps-str">&quot;robocopy.exe&quot;</span> <span class="ps-param">-Argument</span> <span class="ps-str">&quot;C:\\Dados \\\\srv\\backup /MIR&quot;</span>)

<span class="ps-comment"># 08. RDP - habilitar acesso remoto [Admin].</span>
<span class="ps-cmd">Set-ItemProperty</span> <span class="ps-param">-Path</span> <span class="ps-str">&#x27;HKLM:\\System\\CurrentControlSet\\Control\\Terminal Server&#x27;</span> <span class="ps-param">-Name</span> <span class="ps-str">&quot;fDenyTSConnections&quot;</span> <span class="ps-param">-Value</span> 0
<span class="ps-cmd">Enable-NetFirewallRule</span> <span class="ps-param">-Group</span> <span class="ps-str">&quot;@FirewallAPI.dll,-28752&quot;</span><span class="ps-comment">   # Área de Trabalho Remota, em qualquer idioma</span>
mstsc <span class="ps-param">/v:192</span>.168.1.10</code></pre></div>
      <div class="details-card"><h3>Mapa rápido de uso</h3><table><thead><tr><th>#</th><th>Comando</th><th>Finalidade</th><th>Aplicação prática</th></tr></thead><tbody><tr class="cmd-row" data-search="serviços de rede, agendamento e processos enable-psremoting winrm habilita gerenciamento remoto via powershell. necessário antes de usar invoke-command ou enter-pssession."><td class="num">01</td><td><b>Enable-PSRemoting</b><span>WinRM</span></td><td>Habilita gerenciamento remoto via PowerShell.</td><td>Necessário antes de usar Invoke-Command ou Enter-PSSession.</td></tr><tr class="cmd-row" data-search="serviços de rede, agendamento e processos invoke-command / enter-pssession sessão remota executa comandos ou abre shell interativo em host remoto. equivalente ao ssh com powershell como shell."><td class="num">02</td><td><b>Invoke-Command / Enter-PSSession</b><span>Sessão remota</span></td><td>Executa comandos ou abre shell interativo em host remoto.</td><td>Equivalente ao SSH com PowerShell como shell.</td></tr><tr class="cmd-row" data-search="serviços de rede, agendamento e processos openssh server ssh nativo instala e ativa servidor ssh nativo do windows. disponível desde windows 10 1809 - preferível ao winrm em ambientes heterogêneos."><td class="num">03</td><td><b>OpenSSH Server</b><span>SSH nativo</span></td><td>Instala e ativa servidor SSH nativo do Windows.</td><td>Disponível desde Windows 10 1809 - preferível ao WinRM em ambientes heterogêneos.</td></tr><tr class="cmd-row" data-search="serviços de rede, agendamento e processos get-dhcpserverv4lease dhcp server lista leases e reservas do servidor dhcp windows. requer papel dhcp server instalado no windows server."><td class="num">04</td><td><b>Get-DhcpServerv4Lease</b><span>DHCP Server</span></td><td>Lista leases e reservas do servidor DHCP Windows.</td><td>Requer papel DHCP Server instalado no Windows Server.</td></tr><tr class="cmd-row" data-search="serviços de rede, agendamento e processos w32tm ntp configura e verifica sincronização de horário ntp. hora correta é crítica para kerberos - desvio maior que 5 min bloqueia autenticação."><td class="num">05</td><td><b>w32tm</b><span>NTP</span></td><td>Configura e verifica sincronização de horário NTP.</td><td>Hora correta é crítica para Kerberos - desvio maior que 5 min bloqueia autenticação.</td></tr><tr class="cmd-row" data-search="serviços de rede, agendamento e processos get-website / iisreset iis gerencia sites e pools de aplicações do iis. requer módulo webadministration - importar com import-module webadministration."><td class="num">06</td><td><b>Get-WebSite / iisreset</b><span>IIS</span></td><td>Gerencia sites e pools de aplicações do IIS.</td><td>Requer módulo WebAdministration - importar com Import-Module WebAdministration.</td></tr><tr class="cmd-row" data-search="serviços de rede, agendamento e processos register-scheduledtask tarefas agendadas cria tarefas automáticas via powershell. prefira powershell ao schtasks.exe para tarefas complexas."><td class="num">07</td><td><b>Register-ScheduledTask</b><span>Tarefas agendadas</span></td><td>Cria tarefas automáticas via PowerShell.</td><td>Prefira PowerShell ao schtasks.exe para tarefas complexas.</td></tr><tr class="cmd-row" data-search="serviços de rede, agendamento e processos mstsc / rdp acesso remoto rdp habilita e abre sessões de área de trabalho remota. use network level authentication (nla) obrigatório em produção."><td class="num">08</td><td><b>mstsc / RDP</b><span>Acesso remoto RDP</span></td><td>Habilita e abre sessões de Área de Trabalho Remota.</td><td>Use Network Level Authentication (NLA) obrigatório em produção.</td></tr></tbody></table></div>
    </section>
<section class="section" id="monitoramento">
      <div class="section-title"><div><span class="section-kicker">📊 Tema 11</span><h2>Monitoramento, Performance e Capacidade</h2><p>Coleta de métricas de CPU, memória, disco e rede; contadores de desempenho e monitoramento em tempo real.</p></div><button class="copy-section" data-target="code-monitoramento">Copiar bloco</button></div>
      <div class="terminal"><div class="bar"><span></span><span></span><span></span><b>comandos-monitoramento.ps1</b></div><pre><code id="code-monitoramento"><span class="ps-comment"># 01. CPU, memória e processos - resumo de uso de recursos.</span>
<span class="ps-cmd">Get-Process</span><span class="ps-pipe"> | </span><span class="ps-cmd">Sort-Object</span> CPU <span class="ps-param">-Descending</span><span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> <span class="ps-param">-First</span> 10 Name,CPU,WorkingSet
<span class="ps-cmd">Get-CimInstance</span> Win32_OperatingSystem<span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> FreePhysicalMemory,TotalVisibleMemorySize

<span class="ps-comment"># 02. Desempenho de rede - bytes enviados/recebidos por adaptador.</span>
<span class="ps-comment"># No Windows em português os nomes dos contadores são traduzidos (veja com: Get-Counter -ListSet *).</span>
<span class="ps-cmd">Get-CimInstance</span> Win32_PerfFormattedData_Tcpip_NetworkInterface<span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> Name,BytesTotalPersec,PacketsReceivedErrors<span class="ps-comment">   # qualquer idioma</span>
<span class="ps-cmd">Get-Counter</span> <span class="ps-str">&quot;\\Network Interface(*)\\Bytes Total/sec&quot;</span><span class="ps-comment">   # Windows em inglês</span>
<span class="ps-cmd">Get-Counter</span> <span class="ps-str">&quot;\\Network Interface(*)\\Packets Received Errors&quot;</span><span class="ps-comment">   # Windows em inglês</span>

<span class="ps-comment"># 03. Uso de disco - espaço livre por volume.</span>
<span class="ps-cmd">Get-PSDrive</span> <span class="ps-param">-PSProvider</span> FileSystem<span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> Name,Used,Free
<span class="ps-cmd">Get-Volume</span><span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> DriveLetter,FileSystem,Size,SizeRemaining

<span class="ps-comment"># 04. Contadores de Performance - via perfmon ou PowerShell.</span>
<span class="ps-cmd">Get-Counter</span> <span class="ps-param">-Counter</span> <span class="ps-str">&quot;\\Processor(_Total)\\% Processor Time&quot;</span> <span class="ps-param">-Continuous</span> <span class="ps-param">-SampleInterval</span> 2<span class="ps-comment">   # Windows em inglês; Ctrl+C encerra</span>
<span class="ps-cmd">Get-Counter</span> <span class="ps-str">&quot;\\TCPv4\\Connections Established&quot;</span><span class="ps-comment">   # Windows em inglês</span>

<span class="ps-comment"># 05. Tráfego acumulado por adaptador - via Get-NetAdapterStatistics (por processo: resmon.exe, item 06).</span>
<span class="ps-cmd">Get-NetAdapterStatistics</span><span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> Name,ReceivedBytes,SentBytes,ReceivedUnicastPackets

<span class="ps-comment"># 06. Resource Monitor - abrir monitor de recursos gráfico.</span>
resmon.exe
<span class="ps-comment"># Ou via perfmon:</span>
perfmon.exe

<span class="ps-comment"># 07. Relatório de saúde do sistema - coleta automática [Admin].</span>
<span class="ps-cmd">Get-Counter</span> <span class="ps-param">-ListSet</span> *<span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> CounterSetName<span class="ps-pipe"> | </span><span class="ps-cmd">Sort-Object</span> CounterSetName
<span class="ps-comment"># Exportar métricas para CSV:</span>
<span class="ps-cmd">Get-Counter</span> <span class="ps-str">&quot;\\Network Interface(*)\\Bytes Total/sec&quot;</span> <span class="ps-param">-MaxSamples</span> 60<span class="ps-pipe"> | </span><span class="ps-cmd">Export-Counter</span> <span class="ps-param">-Path</span> C:\\metricas.csv <span class="ps-param">-FileFormat</span> CSV

<span class="ps-comment"># 08. Uptime e informações de sistema.</span>
<span class="ps-cmd">Get-CimInstance</span> <span class="ps-param">-ClassName</span> Win32_OperatingSystem<span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> LastBootUpTime,@{N=<span class="ps-str">&#x27;Uptime&#x27;</span>;E={(<span class="ps-cmd">Get-Date</span>)-<span class="ps-var">$_.LastBootUpTime</span>}}
(<span class="ps-cmd">Get-Date</span>) - (gcim Win32_OperatingSystem).LastBootUpTime</code></pre></div>
      <div class="details-card"><h3>Mapa rápido de uso</h3><table><thead><tr><th>#</th><th>Comando</th><th>Finalidade</th><th>Aplicação prática</th></tr></thead><tbody><tr class="cmd-row" data-search="monitoramento, performance e capacidade get-process | sort cpu top processos lista processos ordenados por uso de cpu/memória. equivalente ao top/htop do linux - use em investigações de alta carga."><td class="num">01</td><td><b>Get-Process | Sort CPU</b><span>Top processos</span></td><td>Lista processos ordenados por uso de CPU/memória.</td><td>Equivalente ao top/htop do Linux - use em investigações de alta carga.</td></tr><tr class="cmd-row" data-search="monitoramento, performance e capacidade get-counter network interface bytes por interface taxa de transferência em bytes/seg por adaptador. use -continuous para monitoramento contínuo com interval definido."><td class="num">02</td><td><b>Get-Counter Network Interface</b><span>Bytes por interface</span></td><td>Taxa de transferência em bytes/seg por adaptador.</td><td>Use -Continuous para monitoramento contínuo com interval definido.</td></tr><tr class="cmd-row" data-search="monitoramento, performance e capacidade get-volume uso de disco espaço usado e livre em todos os volumes. crie alerta quando sizeremaining cair abaixo de 10%."><td class="num">03</td><td><b>Get-Volume</b><span>Uso de disco</span></td><td>Espaço usado e livre em todos os volumes.</td><td>Crie alerta quando SizeRemaining cair abaixo de 10%.</td></tr><tr class="cmd-row" data-search="monitoramento, performance e capacidade get-counter tcpv4 connections conexões tcp número de conexões tcp ativas no sistema. monitore para detectar sobrecarga ou ataques de conexão."><td class="num">04</td><td><b>Get-Counter TCPv4 Connections</b><span>Conexões TCP</span></td><td>Número de conexões TCP ativas no sistema.</td><td>Monitore para detectar sobrecarga ou ataques de conexão.</td></tr><tr class="cmd-row" data-search="monitoramento, performance e capacidade get-netadapterstatistics estatísticas nic pacotes e bytes por adaptador de rede. compare receivedunicastpackets antes e depois de um teste."><td class="num">05</td><td><b>Get-NetAdapterStatistics</b><span>Estatísticas NIC</span></td><td>Pacotes e bytes por adaptador de rede.</td><td>Compare ReceivedUnicastPackets antes e depois de um teste.</td></tr><tr class="cmd-row" data-search="monitoramento, performance e capacidade resmon / perfmon monitor gráfico visualização gráfica de cpu, memória, disco e rede. resmon.exe mostra uso por processo - excelente para diagnóstico visual."><td class="num">06</td><td><b>resmon / perfmon</b><span>Monitor gráfico</span></td><td>Visualização gráfica de CPU, memória, disco e rede.</td><td>resmon.exe mostra uso por processo - excelente para diagnóstico visual.</td></tr><tr class="cmd-row" data-search="monitoramento, performance e capacidade export-counter exportar métricas salva contadores em csv ou blg para análise posterior. use para baseline de desempenho antes e após alterações."><td class="num">07</td><td><b>Export-Counter</b><span>Exportar métricas</span></td><td>Salva contadores em CSV ou BLG para análise posterior.</td><td>Use para baseline de desempenho antes e após alterações.</td></tr><tr class="cmd-row" data-search="monitoramento, performance e capacidade get-ciminstance win32_operatingsystem uptime mostra data do último boot e tempo online. use para verificar se reinicializações inesperadas ocorreram."><td class="num">08</td><td><b>Get-CimInstance Win32_OperatingSystem</b><span>Uptime</span></td><td>Mostra data do último boot e tempo online.</td><td>Use para verificar se reinicializações inesperadas ocorreram.</td></tr></tbody></table></div>
    </section>
<section class="section" id="logs">
      <div class="section-title"><div><span class="section-kicker">📜 Tema 12</span><h2>Logs e Auditoria Operacional</h2><p>Consulta ao Windows Event Log, logs de segurança, auditoria de autenticação e eventos críticos do sistema.</p></div><button class="copy-section" data-target="code-logs">Copiar bloco</button></div>
      <div class="terminal"><div class="bar"><span></span><span></span><span></span><b>comandos-logs.ps1</b></div><pre><code id="code-logs"><span class="ps-comment"># 01. Listar logs disponíveis - canais de log do sistema.</span>
<span class="ps-cmd">Get-WinEvent</span> <span class="ps-param">-ListLog</span> *<span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> LogName,RecordCount,IsEnabled<span class="ps-pipe"> | </span><span class="ps-cmd">Sort-Object</span> RecordCount <span class="ps-param">-Descending</span><span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> <span class="ps-param">-First</span> 20

<span class="ps-comment"># 02. Erros do sistema - log System, últimas 24 horas.</span>
<span class="ps-comment"># Níveis: 1 = crítico, 2 = erro.</span>
<span class="ps-cmd">Get-WinEvent</span> <span class="ps-param">-FilterHashtable</span> @{LogName=<span class="ps-str">&quot;System&quot;</span>; Level=1,2; StartTime=(Get-Date).AddDays(-1)}<span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> TimeCreated,Id,Message
eventvwr.msc<span class="ps-comment">                # abrir Visualizador de Eventos gráfico</span>

<span class="ps-comment"># 03. Log de Segurança - eventos de autenticação [Admin].</span>
<span class="ps-cmd">Get-WinEvent</span> <span class="ps-param">-LogName</span> Security <span class="ps-param">-MaxEvents</span> 100<span class="ps-pipe"> | </span><span class="ps-cmd">Where-Object</span>{<span class="ps-var">$_.Id</span> <span class="ps-param">-in</span> 4624,4625,4634,4647,4648}<span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> TimeCreated,Id,Message

<span class="ps-comment"># Eventos de segurança mais importantes:</span>
<span class="ps-comment"># 4624 = Logon bem-sucedido</span>
<span class="ps-comment"># 4625 = Falha de logon</span>
<span class="ps-comment"># 4634 = Logoff</span>
<span class="ps-comment"># 4648 = Logon com credenciais explícitas</span>
<span class="ps-comment"># 4740 = Conta bloqueada</span>
<span class="ps-comment"># 4769 = Solicitação de ticket Kerberos (TGS)</span>
<span class="ps-comment"># 7045 = Novo serviço instalado</span>

<span class="ps-comment"># 04. Falhas de logon - identificar tentativas de acesso.</span>
<span class="ps-cmd">Get-WinEvent</span> <span class="ps-param">-LogName</span> Security <span class="ps-param">-FilterXPath</span> <span class="ps-str">&quot;*[System[EventID=4625]]&quot;</span> <span class="ps-param">-MaxEvents</span> 20<span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> TimeCreated,Message

<span class="ps-comment"># 05. Log de aplicações - erros de software.</span>
<span class="ps-cmd">Get-WinEvent</span> <span class="ps-param">-LogName</span> Application <span class="ps-param">-MaxEvents</span> 30<span class="ps-pipe"> | </span><span class="ps-cmd">Where-Object</span>{<span class="ps-var">$_.Level</span> <span class="ps-param">-le</span> 2}<span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> TimeCreated,ProviderName,Id,Message

<span class="ps-comment"># 06. Eventos de rede - firewall e conexões.</span>
<span class="ps-cmd">Get-WinEvent</span> <span class="ps-param">-LogName</span> <span class="ps-str">&quot;Microsoft-Windows-Windows Firewall With Advanced Security/Firewall&quot;</span> <span class="ps-param">-MaxEvents</span> 20

<span class="ps-comment"># 07. Exportar log para CSV para análise.</span>
<span class="ps-cmd">Get-WinEvent</span> <span class="ps-param">-LogName</span> Security <span class="ps-param">-MaxEvents</span> 500<span class="ps-pipe"> | </span><span class="ps-cmd">Where-Object</span>{<span class="ps-var">$_.Id</span> <span class="ps-param">-eq</span> 4625}<span class="ps-pipe"> | </span><span class="ps-cmd">Export-Csv</span> C:\\falhas-logon.csv <span class="ps-param">-NoTypeInformation</span>

<span class="ps-comment"># 08. Limpar log de eventos [Admin] - usar com cautela.</span>
<span class="ps-cmd">Clear-EventLog</span> <span class="ps-param">-LogName</span> Application
wevtutil cl System<span class="ps-comment">   # limpar log do sistema</span></code></pre></div>
      <div class="details-card"><h3>Mapa rápido de uso</h3><table><thead><tr><th>#</th><th>Comando</th><th>Finalidade</th><th>Aplicação prática</th></tr></thead><tbody><tr class="cmd-row" data-search="logs e auditoria operacional get-winevent -listlog listar logs descobre todos os canais de log disponíveis. use para encontrar logs de aplicações específicas e serviços do windows."><td class="num">01</td><td><b>Get-WinEvent -ListLog</b><span>Listar logs</span></td><td>Descobre todos os canais de log disponíveis.</td><td>Use para encontrar logs de aplicações específicas e serviços do Windows.</td></tr><tr class="cmd-row" data-search="logs e auditoria operacional get-winevent -logname system log do sistema erros e avisos do sistema operacional. filtre por level ≤ 2 para ver apenas erros e críticos."><td class="num">02</td><td><b>Get-WinEvent -LogName System</b><span>Log do sistema</span></td><td>Erros e avisos do sistema operacional.</td><td>Filtre por Level ≤ 2 para ver apenas erros e críticos.</td></tr><tr class="cmd-row" data-search="logs e auditoria operacional get-winevent -logname security log de segurança eventos de autenticação, logon e auditoria. monitorar ids 4625 e 4740 para detectar ataques de força bruta."><td class="num">03</td><td><b>Get-WinEvent -LogName Security</b><span>Log de segurança</span></td><td>Eventos de autenticação, logon e auditoria.</td><td>Monitorar IDs 4625 e 4740 para detectar ataques de força bruta.</td></tr><tr class="cmd-row" data-search="logs e auditoria operacional eventid 4625 falhas de logon registra cada tentativa de logon falha com origem. use xpath filter para consultas eficientes em logs grandes."><td class="num">04</td><td><b>EventID 4625</b><span>Falhas de logon</span></td><td>Registra cada tentativa de logon falha com origem.</td><td>Use XPath filter para consultas eficientes em logs grandes.</td></tr><tr class="cmd-row" data-search="logs e auditoria operacional get-winevent -logname application log de aplicações erros de software e serviços instalados. primeiro lugar para verificar após crash de aplicação ou serviço."><td class="num">05</td><td><b>Get-WinEvent -LogName Application</b><span>Log de aplicações</span></td><td>Erros de software e serviços instalados.</td><td>Primeiro lugar para verificar após crash de aplicação ou serviço.</td></tr><tr class="cmd-row" data-search="logs e auditoria operacional log do firewall eventos de rede registra mudanças de regras e bloqueios do firewall. habilitar auditoria do firewall via gpo para logs de conexão."><td class="num">06</td><td><b>Log do Firewall</b><span>Eventos de rede</span></td><td>Registra mudanças de regras e bloqueios do firewall.</td><td>Habilitar auditoria do firewall via GPO para logs de conexão.</td></tr><tr class="cmd-row" data-search="logs e auditoria operacional export-csv exportar para análise salva eventos em csv para análise em excel ou siem. use para relatórios periódicos de segurança e conformidade."><td class="num">07</td><td><b>Export-Csv</b><span>Exportar para análise</span></td><td>Salva eventos em CSV para análise em Excel ou SIEM.</td><td>Use para relatórios periódicos de segurança e conformidade.</td></tr><tr class="cmd-row" data-search="logs e auditoria operacional clear-eventlog limpar log remove entradas do log - use com cautela em produção. exporte antes de limpar. em auditoria, considerar implicações legais."><td class="num">08</td><td><b>Clear-EventLog</b><span>Limpar log</span></td><td>Remove entradas do log - use com cautela em produção.</td><td>Exporte antes de limpar. Em auditoria, considerar implicações legais.</td></tr></tbody></table></div>
    </section>
<section class="section" id="automacao">
      <div class="section-title"><div><span class="section-kicker">⚙️ Tema 13</span><h2>Automação, Scripts e Administração Remota</h2><p>Padrões de automação com PowerShell, execução remota em massa, inventário automático e integração com ferramentas de gestão.</p></div><button class="copy-section" data-target="code-automacao">Copiar bloco</button></div>
      <div class="terminal"><div class="bar"><span></span><span></span><span></span><b>comandos-automacao.ps1</b></div><pre><code id="code-automacao"><span class="ps-comment"># 01. Execução remota em múltiplos hosts simultaneamente.</span>
<span class="ps-var">$hosts</span> = @(<span class="ps-str">&quot;srv01&quot;</span>,<span class="ps-str">&quot;srv02&quot;</span>,<span class="ps-str">&quot;srv03&quot;</span>)
<span class="ps-cmd">Invoke-Command</span> <span class="ps-param">-ComputerName</span> <span class="ps-var">$hosts</span> <span class="ps-param">-ScriptBlock</span> {
    [PSCustomObject]@{
        Host  = <span class="ps-var">$env</span>:COMPUTERNAME
        IP    = (<span class="ps-cmd">Get-NetIPAddress</span> <span class="ps-param">-AddressFamily</span> IPv4<span class="ps-pipe"> | </span><span class="ps-cmd">Where-Object</span>{<span class="ps-var">$_.PrefixOrigin</span> <span class="ps-param">-ne</span> <span class="ps-str">&#x27;WellKnown&#x27;</span>}).IPAddress
        Uptime= ((<span class="ps-cmd">Get-Date</span>)-(gcim Win32_OperatingSystem).LastBootUpTime).Days
    }
}

<span class="ps-comment"># 02. Inventário automático de rede - coletar IPs e status de vários hosts.</span>
<span class="ps-var">$rede</span> = 1..254<span class="ps-pipe"> | </span><span class="ps-cmd">ForEach-Object</span> <span class="ps-param">-Parallel</span> {
    <span class="ps-var">$ip</span> = <span class="ps-str">&quot;192.168.1.$_&quot;</span>
    if(<span class="ps-cmd">Test-Connection</span> <span class="ps-var">$ip</span> <span class="ps-param">-Count</span> 1 <span class="ps-param">-Quiet</span>){
        [PSCustomObject]@{IP=<span class="ps-var">$ip</span>;DNS=(<span class="ps-cmd">Resolve-DnsName</span> <span class="ps-var">$ip</span> <span class="ps-param">-ErrorAction</span> SilentlyContinue).NameHost}
    }
} <span class="ps-param">-ThrottleLimit</span> 32
<span class="ps-var">$rede</span><span class="ps-pipe"> | </span><span class="ps-cmd">Export-Csv</span> C:\\inventario.csv <span class="ps-param">-NoTypeInformation</span>

<span class="ps-comment"># 03. Verificar serviços em múltiplos servidores.</span>
<span class="ps-cmd">Invoke-Command</span> <span class="ps-param">-ComputerName</span> <span class="ps-var">$hosts</span> <span class="ps-param">-ScriptBlock</span> {
    <span class="ps-cmd">Get-Service</span> WinRM,W32Time,DNS <span class="ps-param">-ErrorAction</span> SilentlyContinue
}<span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> PSComputerName,DisplayName,Status

<span class="ps-comment"># 04. Backup de configuração de rede - exportar configuração completa.</span>
<span class="ps-cmd">netsh</span> dump<span class="ps-pipe"> | </span><span class="ps-cmd">Out-File</span> <span class="ps-str">&quot;C:\\backup-rede-$(Get-Date -Format &#x27;yyyyMMdd&#x27;).txt&quot;</span>
<span class="ps-cmd">Get-NetIPAddress</span><span class="ps-pipe"> | </span><span class="ps-cmd">Export-Csv</span> <span class="ps-str">&quot;C:\\backup-ip.csv&quot;</span>
<span class="ps-cmd">Get-NetRoute</span><span class="ps-pipe"> | </span><span class="ps-cmd">Export-Csv</span> <span class="ps-str">&quot;C:\\backup-rotas.csv&quot;</span>

<span class="ps-comment"># 05. Relatório HTML de inventário de rede.</span>
<span class="ps-cmd">Get-NetAdapter</span><span class="ps-pipe"> | </span><span class="ps-cmd">ConvertTo-Html</span> <span class="ps-param">-Title</span> <span class="ps-str">&quot;Inventário de Rede&quot;</span> <span class="ps-param">-PreContent</span> <span class="ps-str">&quot;&lt;h2&gt;Adaptadores&lt;/h2&gt;&quot;</span><span class="ps-pipe"> |</span>
  <span class="ps-cmd">Out-File</span> <span class="ps-str">&quot;C:\\relatorio-rede.html&quot;</span>
<span class="ps-cmd">Start-Process</span> <span class="ps-str">&quot;C:\\relatorio-rede.html&quot;</span>

<span class="ps-comment"># 06. Monitorar disponibilidade e alertar - loop com notificação.</span>
<span class="ps-var">$hosts</span><span class="ps-pipe"> | </span><span class="ps-cmd">ForEach-Object</span> {
    if(!(<span class="ps-cmd">Test-Connection</span> <span class="ps-var">$_</span> <span class="ps-param">-Count</span> 1 <span class="ps-param">-Quiet</span>)){
        <span class="ps-cmd">Write-Warning</span> <span class="ps-str">&quot;HOST INACESSÍVEL: $_ em $(Get-Date)&quot;</span>
<span class="ps-comment">        # Enviar email ou chamar API de alerta aqui</span>
    }
}

<span class="ps-comment"># 07. PowerShell Remoting em massa - alterar o DNS de vários hosts.</span>
<span class="ps-comment"># Em domínio AD, use o DNS do domínio: com DNS público os hosts deixam de localizar o controlador.</span>
<span class="ps-cmd">Invoke-Command</span> <span class="ps-param">-ComputerName</span> <span class="ps-var">$hosts</span> <span class="ps-param">-ScriptBlock</span> {
    <span class="ps-cmd">Set-DnsClientServerAddress</span> <span class="ps-param">-InterfaceAlias</span> <span class="ps-str">&quot;Ethernet&quot;</span> <span class="ps-param">-ServerAddresses</span> <span class="ps-str">&quot;8.8.8.8&quot;</span>,<span class="ps-str">&quot;1.1.1.1&quot;</span>
    <span class="ps-str">&quot;DNS atualizado em $env:COMPUTERNAME&quot;</span>
}

<span class="ps-comment"># 08. Configurar política de execução e importar módulos de rede.</span>
<span class="ps-cmd">Set-ExecutionPolicy</span> <span class="ps-param">-ExecutionPolicy</span> RemoteSigned <span class="ps-param">-Scope</span> CurrentUser
<span class="ps-cmd">Import-Module</span> NetTCPIP, DnsClient, NetAdapter
<span class="ps-cmd">Get-Module</span> <span class="ps-param">-ListAvailable</span><span class="ps-pipe"> | </span><span class="ps-cmd">Where-Object</span>{<span class="ps-var">$_.Name</span> <span class="ps-param">-like</span> <span class="ps-str">&quot;Net*&quot;</span>}</code></pre></div>
      <div class="details-card"><h3>Mapa rápido de uso</h3><table><thead><tr><th>#</th><th>Comando</th><th>Finalidade</th><th>Aplicação prática</th></tr></thead><tbody><tr class="cmd-row" data-search="automação, scripts e administração remota invoke-command -computername execução remota em massa executa bloco de código em múltiplos hosts simultaneamente. use -asjob para rodar em background e coletar resultados depois."><td class="num">01</td><td><b>Invoke-Command -ComputerName</b><span>Execução remota em massa</span></td><td>Executa bloco de código em múltiplos hosts simultaneamente.</td><td>Use -AsJob para rodar em background e coletar resultados depois.</td></tr><tr class="cmd-row" data-search="automação, scripts e administração remota foreach-object -parallel inventário paralelo varre sub-rede em paralelo com throttlelimit controlado. ps 7+ requerido para -parallel. use jobs em ps 5.1."><td class="num">02</td><td><b>ForEach-Object -Parallel</b><span>Inventário paralelo</span></td><td>Varre sub-rede em paralelo com ThrottleLimit controlado.</td><td>PS 7+ requerido para -Parallel. Use jobs em PS 5.1.</td></tr><tr class="cmd-row" data-search="automação, scripts e administração remota invoke-command + get-service status de serviços verifica serviços em lista de servidores de uma vez. excelente para verificações de pré-manutenção e health checks."><td class="num">03</td><td><b>Invoke-Command + Get-Service</b><span>Status de serviços</span></td><td>Verifica serviços em lista de servidores de uma vez.</td><td>Excelente para verificações de pré-manutenção e health checks.</td></tr><tr class="cmd-row" data-search="automação, scripts e administração remota netsh dump backup de configuração exporta toda a configuração de rede para arquivo. execute antes de qualquer mudança de rede para rollback."><td class="num">04</td><td><b>netsh dump</b><span>Backup de configuração</span></td><td>Exporta toda a configuração de rede para arquivo.</td><td>Execute antes de qualquer mudança de rede para rollback.</td></tr><tr class="cmd-row" data-search="automação, scripts e administração remota convertto-html relatório html gera relatório web a partir de objetos powershell. combine com css para relatórios profissionais de inventário."><td class="num">05</td><td><b>ConvertTo-Html</b><span>Relatório HTML</span></td><td>Gera relatório web a partir de objetos PowerShell.</td><td>Combine com CSS para relatórios profissionais de inventário.</td></tr><tr class="cmd-row" data-search="automação, scripts e administração remota test-connection em loop monitoramento básico verifica disponibilidade de hosts periodicamente. para monitoramento simples - em produção use ferramentas dedicadas."><td class="num">06</td><td><b>Test-Connection em loop</b><span>Monitoramento básico</span></td><td>Verifica disponibilidade de hosts periodicamente.</td><td>Para monitoramento simples - em produção use ferramentas dedicadas.</td></tr><tr class="cmd-row" data-search="automação, scripts e administração remota invoke-command + set-dns aplicar configuração aplica configuração de dns em toda a lista de hosts. modelo de script de remediação em massa para incidentes de dns."><td class="num">07</td><td><b>Invoke-Command + Set-Dns</b><span>Aplicar configuração</span></td><td>Aplica configuração de DNS em toda a lista de hosts.</td><td>Modelo de script de remediação em massa para incidentes de DNS.</td></tr><tr class="cmd-row" data-search="automação, scripts e administração remota set-executionpolicy + import-module preparar ambiente configura política de execução e carrega módulos de rede. remotesigned é o equilíbrio entre segurança e usabilidade."><td class="num">08</td><td><b>Set-ExecutionPolicy + Import-Module</b><span>Preparar ambiente</span></td><td>Configura política de execução e carrega módulos de rede.</td><td>RemoteSigned é o equilíbrio entre segurança e usabilidade.</td></tr></tbody></table></div>
    </section>
<section class="section" id="troubleshooting">
      <div class="section-title"><div><span class="section-kicker">🛠️ Tema 14</span><h2>Fluxos Rápidos de Troubleshooting</h2><p>Sequências de diagnóstico para os cenários mais comuns de falha de rede no Windows, do mais simples ao mais específico.</p></div><button class="copy-section" data-target="code-troubleshooting">Copiar bloco</button></div>
      <div class="terminal"><div class="bar"><span></span><span></span><span></span><b>troubleshooting-windows.ps1</b></div><pre><code id="code-troubleshooting"><span class="ps-comment">## FLUXO 1 - Sem conectividade à Internet</span>
<span class="ps-cmd">ipconfig</span> <span class="ps-param">/all</span><span class="ps-comment">                      # 1. Verificar IP, gateway e DNS configurados</span>
<span class="ps-cmd">ping</span> 127.0.0.1<span class="ps-comment">                     # 2. Stack TCP/IP local funciona?</span>
<span class="ps-cmd">ping</span> 192.168.1.1<span class="ps-comment">                   # 3. Gateway responde? (substituir pelo seu gateway)</span>
<span class="ps-cmd">ping</span> 8.8.8.8<span class="ps-comment">                       # 4. Internet responde (IP direto, sem DNS)?</span>
<span class="ps-cmd">ping</span> google.com<span class="ps-comment">                    # 5. DNS resolve? Se 4 OK e 5 não, problema de DNS</span>
<span class="ps-cmd">ipconfig</span> <span class="ps-param">/flushdns</span><span class="ps-comment">                 # 6. Limpar cache DNS corrompido</span>
<span class="ps-cmd">netsh</span> winsock reset<span class="ps-comment">                # 7. [Admin] Reset Winsock - problemas de stack</span>
<span class="ps-cmd">netsh</span> int ip reset<span class="ps-comment">                 # 8. [Admin] Reset configuração IP</span>
<span class="ps-cmd">ipconfig</span> <span class="ps-param">/release</span><span class="ps-comment">                  # 9. Liberar o endereço DHCP (derruba acesso remoto)</span>
<span class="ps-cmd">ipconfig</span> <span class="ps-param">/renew</span><span class="ps-comment">                    #    e pedir outro</span>

<span class="ps-comment">## FLUXO 2 - DNS não resolve</span>
<span class="ps-cmd">nslookup</span> google.com<span class="ps-comment">                # 1. Testar DNS padrão</span>
<span class="ps-cmd">nslookup</span> google.com 8.8.8.8<span class="ps-comment">       # 2. Testar com Google DNS - se funcionar, DNS local com problema</span>
<span class="ps-cmd">ipconfig</span> <span class="ps-param">/flushdns</span><span class="ps-comment">                 # 3. Limpar cache</span>
<span class="ps-cmd">Get-DnsClientServerAddress</span><span class="ps-comment">        # 4. Verificar DNS configurado por interface</span>
<span class="ps-cmd">Set-DnsClientServerAddress</span> <span class="ps-param">-InterfaceAlias</span> <span class="ps-str">&quot;Ethernet&quot;</span> <span class="ps-param">-ServerAddresses</span> <span class="ps-str">&quot;8.8.8.8&quot;</span><span class="ps-comment">  # 5. [Admin] Forçar DNS externo</span>
<span class="ps-cmd">Resolve-DnsName</span> google.com <span class="ps-param">-Server</span> 8.8.8.8<span class="ps-comment">   # 6. Validar após mudança</span>

<span class="ps-comment">## FLUXO 3 - Serviço não acessível na rede</span>
<span class="ps-cmd">Test-NetConnection</span> <span class="ps-param">-ComputerName</span> 192.168.1.10 <span class="ps-param">-Port</span> 443<span class="ps-comment">   # 1. Porta TCP acessível?</span>
<span class="ps-cmd">netstat</span> <span class="ps-param">-ano</span><span class="ps-pipe"> | </span><span class="ps-cmd">findstr</span> :443<span class="ps-comment">        # 2. Serviço está em escuta?</span>
<span class="ps-cmd">Get-NetFirewallPortFilter</span><span class="ps-pipe"> | </span><span class="ps-cmd">Where-Object</span>{<span class="ps-var">$_.LocalPort</span> <span class="ps-param">-eq</span> <span class="ps-str">&#x27;443&#x27;</span>}<span class="ps-pipe"> | </span><span class="ps-cmd">Get-NetFirewallRule</span><span class="ps-comment">   # 3. Regra de firewall existe?</span>
<span class="ps-cmd">Get-Service</span> <span class="ps-param">-Name</span> <span class="ps-str">&quot;W3SVC&quot;</span><span class="ps-comment">         # 4. Serviço está rodando?</span>
<span class="ps-cmd">ping</span> 192.168.1.10<span class="ps-comment">                  # 5. Host responde ICMP?</span>
<span class="ps-cmd">tracert</span> 192.168.1.10<span class="ps-comment">              # 6. Qual salto está bloqueando?</span>

<span class="ps-comment">## FLUXO 4 - Lentidão e alta latência</span>
<span class="ps-cmd">Get-Counter</span> <span class="ps-str">&quot;\\Network Interface(*)\\Bytes Total/sec&quot;</span><span class="ps-comment">   # 1. Saturação de interface?</span>
<span class="ps-cmd">netstat</span> <span class="ps-param">-ano</span><span class="ps-pipe"> | </span><span class="ps-cmd">findstr</span> ESTABLISHED<span class="ps-pipe"> | </span><span class="ps-cmd">Measure-Object</span><span class="ps-comment">   # 2. Muitas conexões?</span>
<span class="ps-cmd">Get-Process</span><span class="ps-pipe"> | </span><span class="ps-cmd">Sort-Object</span> CPU <span class="ps-param">-Desc</span><span class="ps-pipe"> | </span><span class="ps-cmd">Select-Object</span> <span class="ps-param">-First</span> 5<span class="ps-comment">   # 3. Processo consumindo CPU?</span>
<span class="ps-cmd">pathping</span> 8.8.8.8<span class="ps-comment">                   # 4. Perda em algum salto?</span>
<span class="ps-cmd">Get-NetAdapterStatistics</span> <span class="ps-param">-Name</span> <span class="ps-str">&quot;Ethernet&quot;</span><span class="ps-comment">   # 5. Erros de pacote na interface?</span>

<span class="ps-comment">## FLUXO 5 - Autenticação AD falhando</span>
<span class="ps-cmd">nltest</span> <span class="ps-param">/sc_verify:dominio</span>.com.br<span class="ps-comment">   # 1. Canal seguro com DC OK?</span>
<span class="ps-cmd">klist</span><span class="ps-comment">                              # 2. Tickets Kerberos presentes?</span>
<span class="ps-cmd">klist</span> purge<span class="ps-comment">                        # 3. Apagar os tickets da sessão e obter novos</span>
<span class="ps-cmd">w32tm</span> <span class="ps-param">/query</span> <span class="ps-param">/status</span><span class="ps-comment">               # 4. Hora sincronizada? (desvio &gt;5min bloqueia Kerberos)</span>
<span class="ps-cmd">w32tm</span> <span class="ps-param">/resync</span><span class="ps-comment">                      # 5. Forçar sincronização</span>
<span class="ps-cmd">Get-WinEvent</span> <span class="ps-param">-LogName</span> Security <span class="ps-param">-FilterXPath</span> <span class="ps-str">&quot;*[System[EventID=4740]]&quot;</span> <span class="ps-param">-MaxEvents</span> 10<span class="ps-comment">   # 6. Conta bloqueada?</span>
<span class="ps-cmd">ping</span> dominio.com.br<span class="ps-comment">                # 7. DC acessível?</span></code></pre></div>
      <!-- a-parte -->
      <div class="note"><h3>Fluxo 6: reset completo (último recurso)</h3><p><strong>Atenção:</strong> este fluxo apaga IP fixo e rotas manuais, devolve o firewall do Windows às regras padrão e exige reiniciar o computador. Não execute por acesso remoto: a conexão cai. Faça o backup, rode um comando por vez e salve seus arquivos antes de reiniciar.</p></div>
      <div class="terminal"><div class="bar"><span></span><span></span><span></span><b>reset-de-rede.ps1</b></div><pre><code id="code-reset-rede"><span class="ps-comment">## FLUXO 6 - Reset completo de configuração de rede [Admin]</span>
<span class="ps-comment"># 1. Backup: guardar a configuração atual antes de apagar</span>
<span class="ps-cmd">New-Item</span> <span class="ps-param">-ItemType</span> Directory <span class="ps-param">-Force</span> C:\\backup-rede
<span class="ps-cmd">ipconfig</span> <span class="ps-param">/all</span> &gt; C:\\backup-rede\\ipconfig.txt
<span class="ps-cmd">netsh</span> interface dump &gt; C:\\backup-rede\\interfaces.txt
<span class="ps-cmd">netsh</span> advfirewall export <span class="ps-str">&quot;C:\\backup-rede\\firewall.wfw&quot;</span>

<span class="ps-comment"># 2. Reset da pilha de rede</span>
<span class="ps-cmd">netsh</span> winsock reset
<span class="ps-cmd">netsh</span> int ip reset C:\\backup-rede\\resetlog.txt
<span class="ps-cmd">ipconfig</span> <span class="ps-param">/flushdns</span>

<span class="ps-comment"># 3. Só se o problema for o firewall (apaga todas as regras criadas): tire o # e execute
# netsh advfirewall reset
# Para voltar atrás: netsh advfirewall import &quot;C:\\backup-rede\\firewall.wfw&quot;</span>

<span class="ps-comment"># 4. O reset só vale depois de reiniciar: salve tudo, tire o # e execute
# Restart-Computer</span></code></pre></div>
      <!-- /a-parte -->
      <div class="details-card"><h3>Mapa rápido de uso</h3><table><thead><tr><th>#</th><th>Fluxo</th><th>Cenário</th><th>Diagnóstico inicial</th></tr></thead><tbody><tr class="cmd-row" data-search="fluxos rápidos de troubleshooting sem internet sem conectividade máquina não acessa a internet. seguir pilha: loopback → gateway → ip externo → dns. isolar a camada com falha."><td class="num">01</td><td><b>Sem Internet</b><span>Sem conectividade</span></td><td>Máquina não acessa a Internet.</td><td>Seguir pilha: loopback → gateway → IP externo → DNS. Isolar a camada com falha.</td></tr><tr class="cmd-row" data-search="fluxos rápidos de troubleshooting dns não resolve resolução de nomes aplicações não resolvem nomes mas ip direto funciona. testar com dns externo (8.8.8.8). se funcionar, problema é no dns configurado."><td class="num">02</td><td><b>DNS não resolve</b><span>Resolução de nomes</span></td><td>Aplicações não resolvem nomes mas IP direto funciona.</td><td>Testar com DNS externo (8.8.8.8). Se funcionar, problema é no DNS configurado.</td></tr><tr class="cmd-row" data-search="fluxos rápidos de troubleshooting serviço inacessível porta tcp bloqueada não consegue conectar em serviço remoto. verificar se serviço escuta, firewall permite e rota existe."><td class="num">03</td><td><b>Serviço inacessível</b><span>Porta TCP bloqueada</span></td><td>Não consegue conectar em serviço remoto.</td><td>Verificar se serviço escuta, firewall permite e rota existe.</td></tr><tr class="cmd-row" data-search="fluxos rápidos de troubleshooting lentidão de rede alta latência conexão lenta ou timeouts intermitentes. verificar saturação de link, erros de nic e perda por salto com pathping."><td class="num">04</td><td><b>Lentidão de rede</b><span>Alta latência</span></td><td>Conexão lenta ou timeouts intermitentes.</td><td>Verificar saturação de link, erros de NIC e perda por salto com pathping.</td></tr><tr class="cmd-row" data-search="fluxos rápidos de troubleshooting autenticação ad kerberos / ldap login no domínio falha ou acesso a recursos negado. verificar canal seguro, hora sincronizada e tickets kerberos."><td class="num">05</td><td><b>Autenticação AD</b><span>Kerberos / LDAP</span></td><td>Login no domínio falha ou acesso a recursos negado.</td><td>Verificar canal seguro, hora sincronizada e tickets Kerberos.</td></tr><tr class="cmd-row" data-search="fluxos rápidos de troubleshooting reset de rede último recurso configuração corrompida após mudanças ou malware. fazer backup, depois resetar winsock e ip. firewall só se ele for a causa. exige reiniciar."><td class="num">06</td><td><b>Reset de rede</b><span>Último recurso</span></td><td>Configuração corrompida após mudanças ou malware.</td><td>Fazer backup, depois resetar Winsock e IP. Firewall só se ele for a causa. Exige reiniciar.</td></tr></tbody></table></div>
    </section>
`},l={"&amp;":`&`,"&lt;":`<`,"&gt;":`>`,"&quot;":`"`,"&#39;":`'`},u=e=>e.replace(/&(amp|lt|gt|quot|#39);/g,e=>l[e]),d=e=>u(e.replace(/<[^>]+>/g,` `)).replace(/\s+/g,` `).trim();function f(e){let t=[],n=/<section class="section" id="([^"]+)">([\s\S]*?)<\/section>/g,r;for(;r=n.exec(c[e]);){let e=r[2],n=e.match(/<span class="section-kicker">([^<]*)<\/span><h2>([\s\S]*?)<\/h2><p>([\s\S]*?)<\/p>/),i=e.match(/<div class="terminal">[\s\S]*?<\/code><\/pre><\/div>/)[0],a=[...e.matchAll(/<tr class="cmd-row" data-search="([^"]*)"><td class="num">([^<]*)<\/td><td><b>([^<]*)<\/b><span>([^<]*)<\/span><\/td><td>([^<]*)<\/td><td>([^<]*)<\/td><\/tr>/g)].map(e=>({busca:u(e[1]),num:e[2],comando:u(e[3]),nome:u(e[4]),finalidade:u(e[5]),aplicacao:u(e[6])}));t.push({id:r[1],kicker:n[1].replace(/^[^A-Za-zÀ-ÿ0-9]+/,``).trim(),titulo:u(n[2]),descricao:u(n[3]),terminal:i,aParte:e.match(/<!-- a-parte -->([\s\S]*?)<!-- \/a-parte -->/)?.[1].trim()||``,codigoId:i.match(/<code id="([^"]+)"/)[1],linhas:a,busca:d(e).toLowerCase()})}return t}var p=n();function m({codigoId:e,titulo:t}){let[n,r]=(0,a.useState)(!1);return(0,p.jsx)(`button`,{type:`button`,className:`button button-ghost button-sm`,onClick:async()=>{let t=document.getElementById(e);if(t)try{await navigator.clipboard.writeText(t.innerText),r(!0),setTimeout(()=>r(!1),1400)}catch{}},"aria-label":`Copiar os comandos de ${t}`,children:(0,p.jsx)(`span`,{"aria-live":`polite`,children:n?`Bloco copiado`:`Copiar bloco`})})}function h({linhas:e}){return(0,p.jsxs)(`div`,{className:`cmd-mapa`,children:[(0,p.jsx)(`h3`,{children:`Mapa rápido de uso`}),(0,p.jsx)(`div`,{className:`table-wrap`,children:(0,p.jsxs)(`table`,{children:[(0,p.jsx)(`thead`,{children:(0,p.jsxs)(`tr`,{children:[(0,p.jsx)(`th`,{scope:`col`,children:`#`}),(0,p.jsx)(`th`,{scope:`col`,children:`Comando`}),(0,p.jsx)(`th`,{scope:`col`,children:`Finalidade`}),(0,p.jsx)(`th`,{scope:`col`,children:`Aplicação prática`})]})}),(0,p.jsx)(`tbody`,{children:e.map(e=>(0,p.jsxs)(`tr`,{children:[(0,p.jsx)(`td`,{className:`cmd-num`,children:e.num}),(0,p.jsxs)(`td`,{children:[(0,p.jsx)(`code`,{className:`cmd-nome`,children:e.comando}),(0,p.jsx)(`span`,{className:`cmd-sub`,children:e.nome})]}),(0,p.jsx)(`td`,{children:e.finalidade}),(0,p.jsx)(`td`,{children:e.aplicacao})]},e.num))})]})})]})}function g({guia:e}){let t=s[e],n=(0,a.useMemo)(()=>f(e),[e]),[o,c]=(0,a.useState)(``),l=o.trim().toLowerCase(),u=n.map(e=>({...e,visivel:!l||e.busca.includes(l),linhasVisiveis:l?e.linhas.filter(e=>e.busca.includes(l)):e.linhas})),d=u.filter(e=>e.visivel).length,g=n.reduce((e,t)=>e+t.linhas.length,0);(0,a.useEffect)(()=>{window.ptTerminal?.()},[]);let _=[{id:`topo`,label:`Temas`,secoes:n.map(e=>({id:e.id,label:e.titulo}))}],v=(0,p.jsx)(`section`,{className:`hero guide-hero`,id:`topo`,"aria-labelledby":`guia-title`,children:(0,p.jsxs)(`div`,{className:`container hero-grid`,children:[(0,p.jsxs)(`div`,{className:`hero-copy`,children:[(0,p.jsx)(`p`,{className:`eyebrow`,children:t.eyebrow}),(0,p.jsx)(`h1`,{id:`guia-title`,children:t.titulo}),(0,p.jsx)(`p`,{className:`hero-text`,dangerouslySetInnerHTML:{__html:t.nota}}),(0,p.jsxs)(`div`,{className:`hero-actions`,children:[(0,p.jsx)(`a`,{className:`button button-primary`,href:`#${n[0].id}`,children:`Ver os temas`}),(0,p.jsxs)(`a`,{className:`button button-ghost`,href:t.vejaTambem.href,children:[t.vejaTambem.label,` `,(0,p.jsx)(`span`,{"aria-hidden":`true`,children:`→`})]})]})]}),(0,p.jsxs)(`dl`,{className:`card hero-summary`,children:[(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`dt`,{children:`Temas`}),(0,p.jsx)(`dd`,{children:n.length})]}),(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`dt`,{children:`Comandos no mapa de uso`}),(0,p.jsx)(`dd`,{children:g})]}),(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`dt`,{children:`Cópia`}),(0,p.jsx)(`dd`,{children:`um bloco por tema`})]})]})]})});return(0,p.jsxs)(i,{toc:_,brandSub:t.brandSub,menuLabel:`Temas do guia`,hero:v,children:[(0,p.jsxs)(`div`,{className:`catalog-toolbar cmd-toolbar`,children:[(0,p.jsxs)(`label`,{className:`catalog-search`,children:[(0,p.jsx)(`span`,{className:`sr-only`,children:`Buscar no guia`}),(0,p.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`16`,height:`16`,"aria-hidden":`true`,children:[(0,p.jsx)(`circle`,{cx:`11`,cy:`11`,r:`7`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`}),(0,p.jsx)(`path`,{d:`m20 20-4.2-4.2`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`})]}),(0,p.jsx)(`input`,{type:`search`,value:o,placeholder:`Buscar comando, tema ou aplicação...`,onChange:e=>c(e.target.value)})]}),(0,p.jsx)(`p`,{className:`cmd-contagem`,"aria-live":`polite`,children:l?`${d} de ${n.length} temas`:`${n.length} temas`})]}),l&&d===0&&(0,p.jsxs)(`p`,{className:`note`,children:[`Nenhum tema contém “`,o.trim(),`”.`]}),u.map(e=>(0,p.jsxs)(r,{id:e.id,kicker:e.kicker,title:e.titulo,lead:e.descricao,hidden:!e.visivel,actions:(0,p.jsx)(m,{codigoId:e.codigoId,titulo:e.titulo}),children:[(0,p.jsx)(`div`,{className:`cmd-bloco`,dangerouslySetInnerHTML:{__html:e.terminal}}),e.aParte&&(0,p.jsx)(`div`,{className:`cmd-bloco`,dangerouslySetInnerHTML:{__html:e.aParte}}),e.linhasVisiveis.length>0&&(0,p.jsx)(h,{linhas:e.linhasVisiveis})]},e.id)),(0,p.jsxs)(`p`,{className:`note`,children:[`Veja também: `,(0,p.jsx)(`a`,{href:t.vejaTambem.href,children:t.vejaTambem.label}),`.`]})]})}var _=document.getElementById(`root`),v=(0,p.jsx)(a.StrictMode,{children:(0,p.jsx)(g,{guia:_.dataset.pagina})});_.hasChildNodes()?(0,o.hydrateRoot)(_,v):(0,o.createRoot)(_).render(v);