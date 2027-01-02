// Dados dos roteiros de laboratório Wi-Fi (labs/lab01 a lab05).
// O conteúdo de cada roteiro fica em conteudo/<lab>.html, com uma <section id> por seção.
// lead e aviso aceitam HTML simples (strong, code, a).
export const LAB_META = {
  "lab01": {
    "arquivo": "lab01-reconhecimento.html",
    "eyebrow": "Laboratório 01 · Reconhecimento Passivo",
    "titulo": "Reconhecimento Passivo com Kismet",
    "lead": "Mapeamento de redes IEEE 802.11 sem transmitir nenhum pacote. Identificação de access points, clientes, protocolos, probe requests e uso do Kismet como sistema de detecção de intrusão (IDS) na própria rede.",
    "badges": [
      "Kismet 2025-09",
      "Monitor Mode",
      "Passivo - sem injeção",
      "WPA2 · WPA3 · WEP",
      "Somente rede própria/autorizada"
    ],
    "stats": [
      {
        "valor": "Passivo",
        "rotulo": "Modo de operação"
      },
      {
        "valor": "0",
        "rotulo": "Pacotes transmitidos"
      },
      {
        "valor": "2501",
        "rotulo": "Porta Web UI"
      },
      {
        "valor": "IDS",
        "rotulo": "Função adicional"
      }
    ],
    "aviso": "Execute estas atividades <strong>somente em redes próprias</strong> ou com autorização explícita. Acesso não autorizado é crime - <strong>Lei 12.737/2012</strong> e <strong>Lei 12.965/2014</strong>."
  },
  "lab02": {
    "arquivo": "lab02-captura.html",
    "eyebrow": "Laboratório 02 · Captura e Análise de Tráfego",
    "titulo": "Captura de Tráfego com Wireshark e tcpdump",
    "lead": "Captura e análise forense de frames IEEE 802.11 em modo monitor. Filtragem de handshakes EAPOL, beacons, probe requests e análise de capturas PCAP com Wireshark e tshark.",
    "badges": [
      "Wireshark 4.x",
      "tshark · tcpdump",
      "airodump-ng",
      "Análise PCAP",
      "Somente rede própria/autorizada"
    ],
    "stats": [
      {
        "valor": "PCAP",
        "rotulo": "Formato de captura"
      },
      {
        "valor": "EAPOL",
        "rotulo": "Protocolo de autenticação"
      },
      {
        "valor": "802.11",
        "rotulo": "Frames capturados"
      },
      {
        "valor": "4-Way",
        "rotulo": "Handshake WPA2"
      }
    ],
    "aviso": "Capture tráfego <strong>somente em redes próprias</strong> ou com autorização explícita. Lei 12.737/2012 e Lei 12.965/2014."
  },
  "lab03": {
    "arquivo": "lab03-protocolos.html",
    "eyebrow": "Laboratório 03 · Protocolos e Criptografia",
    "titulo": "Análise de Protocolos WPA2 e WPA3",
    "lead": "Estudo aprofundado dos mecanismos de autenticação 802.11: 4-Way Handshake WPA2-PSK, SAE/Dragonfly (WPA3), Protected Management Frames (PMF) e o ataque PMKID sem cliente associado.",
    "badges": [
      "WPA2-CCMP · WPA3-SAE",
      "4-Way Handshake",
      "PMF · IEEE 802.11w",
      "PMKID · hcxtools",
      "Somente rede própria/autorizada"
    ],
    "stats": [
      {
        "valor": "AES-128",
        "rotulo": "Criptografia WPA2"
      },
      {
        "valor": "SAE",
        "rotulo": "Auth WPA3-Personal"
      },
      {
        "valor": "PMF",
        "rotulo": "Proteção de mgmt frames"
      },
      {
        "valor": "PMKID",
        "rotulo": "Captura sem cliente"
      }
    ],
    "aviso": "Atividades <strong>somente em redes próprias</strong> ou com autorização explícita. Lei 12.737/2012 e Lei 12.965/2014."
  },
  "lab04": {
    "arquivo": "lab04-ataques.html",
    "eyebrow": "Laboratório 04 · Ataques e Contramedidas",
    "titulo": "Ataques a Redes Wi-Fi e Contramedidas",
    "lead": "Demonstração em ambiente isolado e autorizado dos principais vetores de ataque: desautenticação (DeAuth), Evil Twin / Rogue AP, captura de handshake WPA2 e ataque ao WPS PIN. Análise de impacto e contramedidas para cada vetor.",
    "badges": [
      "DeAuth · 802.11w",
      "Evil Twin · Rogue AP",
      "WPS PIN · Pixie Dust",
      "Contramedidas práticas",
      "Somente rede própria/autorizada"
    ],
    "stats": [
      {
        "valor": "4",
        "rotulo": "Vetores de ataque"
      },
      {
        "valor": "11k",
        "rotulo": "Tentativas máx. WPS"
      },
      {
        "valor": "PMF",
        "rotulo": "Proteção contra DeAuth"
      },
      {
        "valor": "WPA3",
        "rotulo": "Contramedida recomendada"
      }
    ],
    "aviso": "Execute <strong>somente em ambiente de laboratório isolado</strong>, em redes próprias e com autorização explícita. Ataques a redes de terceiros são crime - <strong>Lei 12.737/2012</strong> e <strong>Lei 12.965/2014</strong>. Nunca aplique estas técnicas fora do contexto educacional autorizado."
  },
  "lab05": {
    "arquivo": "lab05-ferramentas.html",
    "eyebrow": "Laboratório 05 · Referência de Ferramentas",
    "titulo": "Laboratório de Segurança Wi-Fi com Kismet, Aircrack-ng, Reaver e Wifite",
    "lead": "Roteiro prático para análise e teste de segurança em redes IEEE 802.11, abrangendo reconhecimento passivo, captura de handshakes, ataque a WPS e automação de auditorias. Material voltado a pentests autorizados, disciplinas de segurança e preparação para certificações como CEH, eJPT e OSCP.",
    "badges": [
      "Kali Linux ou Parrot OS",
      "WPA2 / WPA3",
      "Monitor Mode",
      "AP + smartphone/notebook",
      "CEH · eJPT · OSCP",
      "Somente uso autorizado"
    ],
    "stats": [
      {
        "valor": "4",
        "rotulo": "Ferramentas cobertas"
      },
      {
        "valor": "6",
        "rotulo": "Módulos do laboratório"
      },
      {
        "valor": "802.11",
        "rotulo": "Padrão IEEE alvo"
      },
      {
        "valor": "WPA2/3",
        "rotulo": "Protocolos abordados"
      },
      {
        "valor": "AP",
        "rotulo": "Ambiente isolado de baixo custo"
      }
    ],
    "aviso": "Execute estas ferramentas <strong>somente em redes próprias</strong> ou com <strong>autorização explícita e por escrito</strong> do responsável pela rede. No Brasil, acesso não autorizado a sistemas é crime tipificado na <strong>Lei 12.737/2012</strong> (Lei Carolina Dieckmann) e no <strong>Marco Civil da Internet (Lei 12.965/2014)</strong>. Este material é exclusivamente educacional."
  }
};
