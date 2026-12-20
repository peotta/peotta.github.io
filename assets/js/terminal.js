/* Padrão de terminal dos laboratórios, materiais, cursos e certificações.
   Converte cada bloco <pre> da página em um terminal azul com realce de sintaxe,
   rótulo e botão Copiar (copia só os comandos, sem prompt e sem saída).
   Mantém comentários e saídas já marcados pela página. */
(function () {
  'use strict';

  var COMENTARIO = /(^|\s)(cm|co|sh-comment|ps-comment|tok-comment)(\s|$)/;
  var SAIDA = /(^|\s)(cs|out|output|tok-out)(\s|$)/;
  var ALERTA = /(^|\s)(cw)(\s|$)/;
  var FILTRO = /(^|\s)(cv)(\s|$)/;

  var RX_PROMPT = /^(\s*)(\$|PS [^>\n]*>|[A-Za-z][\w.-]*(?:\([^)\n]*\))?[#>])(?=\s|$)/;
  var RX_LINHA_COMENT = /^\s*(#|!|\/\/)/;
  var RX_IP = /^\d{1,3}(?:\.\d{1,3}){3}(?:\/\d{1,2})?[,;]?$/;
  var RX_IPV6 = /^[0-9a-f]{0,4}(?::[0-9a-f]{0,4}){2,7}(?:\/\d{1,3})?$/i;
  var RX_MAC = /^[0-9a-f]{4}\.[0-9a-f]{4}\.[0-9a-f]{4}$|^(?:[0-9a-f]{2}[:-]){5}[0-9a-f]{2}$/i;
  var RX_IFACE = /^(?:(?:gigabit|fast|ten)?ethernet|gi?|fa|te|se(?:rial)?|lo(?:opback)?|vlan|tunnel|port-channel|po)[\d/.:-]*\d[\d/.:-]*$|^(?:eth|ens|enp|wlan|wlp|br|veth|tun|wlx|mon)[\w.]*\d\w*$/i;
  var RX_NUM = /^\d+$/;
  var RX_FLAG = /^--?[A-Za-z][\w-]*(?:=.*)?$/;
  var RX_VAR = /^\$[\w:{}.]+$/;
  var RX_OP = /^(?:\||\|\||&&|>|>>|<|2>|2>&1|;)$/;
  var PRIV = { sudo: 1, su: 1, doas: 1 };
  var NEGA = { no: 1, shutdown: 1 };
  var CISCO = 'show enable configure conf interface int ip ipv6 router hostname no shutdown switchport vlan line password login exit end copy write spanning-tree access-list encapsulation service banner username clock do name network router-id default-router dns-server lease domain-name crypto logging ntp snmp-server permit deny passive-interface default-information redistribute area channel-group standby duplex speed description transport exec-timeout ospf'.split(' ');
  var WINDOWS = 'ipconfig tracert netsh nslookup arp route getmac pathping netstat'.split(' ');
  var NEUTRO = 'ping traceroute tracert ssh telnet'.split(' ');

  function span(cls, txt) {
    var s = document.createElement('span');
    s.className = cls;
    s.textContent = txt;
    return s;
  }

  // Lista de trechos {txt, tipo}: raw (comando), cm (comentário), out (saída), warn, str.
  function trechos(no, tipo, lista) {
    for (var i = 0; i < no.childNodes.length; i++) {
      var c = no.childNodes[i];
      if (c.nodeType === 3) {
        lista.push({ txt: c.nodeValue, tipo: tipo });
      } else if (c.nodeType === 1) {
        if (c.tagName === 'A' && c.getAttribute('aria-hidden') === 'true') continue;
        var cls = c.className && typeof c.className === 'string' ? c.className : '';
        var t = tipo;
        if (tipo === 'raw') {
          if (COMENTARIO.test(cls)) t = 'cm';
          else if (SAIDA.test(cls)) t = 'out';
          else if (ALERTA.test(cls)) t = 'warn';
          else if (FILTRO.test(cls)) t = 'str';
        }
        trechos(c, t, lista);
      }
    }
    return lista;
  }

  function classe(tok, est) {
    if (/^["'].*["']$/.test(tok)) return 't-str';
    if (RX_OP.test(tok)) return 't-op';
    if (est.primeiro) {
      if (PRIV[tok]) return 't-priv';
      return NEGA[tok] ? 't-neg' : 't-cmd';
    }
    if (RX_VAR.test(tok)) return 't-iface';
    if (RX_IP.test(tok) || RX_IPV6.test(tok) || RX_MAC.test(tok)) return 't-ip';
    if (RX_IFACE.test(tok)) return 't-iface';
    if (RX_FLAG.test(tok)) return 't-flag';
    if (RX_NUM.test(tok)) return 't-num';
    return '';
  }

  // Realça uma linha (ou parte de linha) de comando.
  function realca(txt, est, frag, copia) {
    if (est.inicio) {
      if (RX_LINHA_COMENT.test(txt)) {
        frag.appendChild(span('t-comment', txt));
        copia.push(txt);
        return;
      }
      var m = RX_PROMPT.exec(txt);
      if (m && (m[2] !== '#' || /^\s*#\s/.test(txt) === false)) {
        frag.appendChild(document.createTextNode(m[1]));
        frag.appendChild(span('t-prompt', m[2]));
        est.temPrompt = true;
        if (/[#>]$/.test(m[2]) && m[2] !== '$' && !/^PS /.test(m[2])) est.cisco = true;
        txt = txt.slice(m[0].length);
      }
      est.inicio = false;
    }
    var partes = txt.match(/"[^"\n]*"|'[^'\n]*'|\s+|[^\s]+/g) || [];
    var resto = '';
    for (var i = 0; i < partes.length; i++) {
      var p = partes[i];
      if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); resto += p; continue; }
      if (!est.primeiro && (p.charAt(0) === '#' || (est.cisco && p.charAt(0) === '!'))) {
        frag.appendChild(span('t-comment', partes.slice(i).join('')));
        return copia.push(resto.replace(/\s+$/, ''));
      }
      if (est.primeiro && !PRIV[p]) est.comandos.push(p.toLowerCase());
      var c = classe(p, est);
      frag.appendChild(c ? span(c, p) : document.createTextNode(p));
      resto += p;
      if (est.primeiro && PRIV[p]) { est.primeiro = true; est.posPriv = true; continue; }
      est.primeiro = RX_OP.test(p);
    }
    copia.push(resto);
  }

  function processa(pre) {
    var code = pre.querySelector('code') || pre;
    var base = /(^|\s)output(\s|$)/.test(pre.className) ? 'out' : 'raw';
    var lista = trechos(code, base, []);
    var frag = document.createDocumentFragment();
    var est = { inicio: true, primeiro: true, cisco: false, temPrompt: false, comandos: [] };
    var copia = [];
    var temComando = false;
    var linhaCopia = [];

    function fimLinha() {
      copia.push(linhaCopia.join(''));
      linhaCopia = [];
    }

    lista.forEach(function (tr) {
      var linhas = tr.txt.split('\n');
      linhas.forEach(function (ln, j) {
        if (j > 0) {
          frag.appendChild(document.createTextNode('\n'));
          fimLinha();
          est.inicio = true;
          est.primeiro = true;
        }
        if (!ln) return;
        if (tr.tipo === 'raw') {
          if (ln.trim()) temComando = true;
          var parcial = [];
          realca(ln, est, frag, parcial);
          linhaCopia.push(parcial.join(''));
        } else {
          var cls = tr.tipo === 'cm' ? 't-comment' : tr.tipo === 'warn' ? 't-num' : tr.tipo === 'str' ? 't-str' : 't-out';
          frag.appendChild(span(cls, ln));
          if (tr.tipo === 'cm' || tr.tipo === 'str') linhaCopia.push(ln);
          if (tr.tipo !== 'cm' && est.inicio) est.inicio = false;
        }
      });
    });
    fimLinha();

    code.textContent = '';
    code.appendChild(frag);

    var texto = copia.join('\n').replace(/\n{3,}/g, '\n\n').replace(/^\n+|\n+$/g, '');
    var relevantes = est.comandos.filter(function (c) { return NEUTRO.indexOf(c) < 0; });
    var nCisco = relevantes.filter(function (c) { return CISCO.indexOf(c) >= 0; }).length;
    var soCisco = relevantes.length > 0 && nCisco / relevantes.length >= 0.6;
    var win = est.comandos.length > 0 && est.comandos.every(function (c) { return WINDOWS.indexOf(c) >= 0 || NEUTRO.indexOf(c) >= 0; }) && est.comandos.some(function (c) { return WINDOWS.indexOf(c) >= 0; });
    return { temComando: temComando, cisco: est.cisco || soCisco, windows: win, texto: texto };
  }

  function rotulo(dica, info) {
    if (!info.temComando) return 'Saída';
    if (dica === 'ps') return 'PowerShell';
    if (dica === 'sh' || /\/labs\//.test(location.pathname)) return 'Linux';
    if (info.cisco) return 'Cisco IOS';
    if (info.windows) return 'Windows';
    return 'Terminal';
  }

  function botaoCopiar(texto) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'pt-term-copy';
    b.textContent = 'Copiar';
    b.setAttribute('aria-label', 'Copiar os comandos do bloco');
    b.addEventListener('click', function () {
      var ok = function () {
        b.textContent = 'Copiado';
        setTimeout(function () { b.textContent = 'Copiar'; }, 1800);
      };
      if (navigator.clipboard) navigator.clipboard.writeText(texto).then(ok, function () {});
    });
    return b;
  }

  function aplica() {
    var blocos = document.querySelectorAll('pre');
    Array.prototype.forEach.call(blocos, function (pre) {
      if (pre.closest('.pt-term') || pre.hasAttribute('data-sem-terminal')) return;
      // JSON, XML e HTML não são linha de comando: ficam como estão.
      if (/^\s*[{\[<]/.test(pre.textContent)) return;
      var dica = pre.querySelector('.ps-cmd, .ps-param') ? 'ps' : pre.querySelector('.sh-cmd, .tok-cmd, .tok-prompt') ? 'sh' : '';
      var info = processa(pre);
      var hospede = pre.parentElement && pre.parentElement.classList.contains('terminal') ? pre.parentElement : null;
      var barraAntiga = hospede ? hospede.querySelector('.bar') : null;
      var nomeAntigo = barraAntiga && barraAntiga.querySelector('b') ? barraAntiga.querySelector('b').textContent : '';

      var moldura = document.createElement('div');
      moldura.className = 'pt-term';
      var barra = document.createElement('div');
      barra.className = 'pt-term-bar';
      barra.appendChild(span('pt-term-label', nomeAntigo || rotulo(dica, info)));
      // A página que já tem botão "Copiar bloco" na seção mantém o dela.
      if (!hospede && info.temComando) barra.appendChild(botaoCopiar(info.texto));
      moldura.appendChild(barra);

      var alvo = hospede || (pre.parentElement && pre.parentElement.classList.contains('sourceCode') ? pre.parentElement : pre);
      alvo.parentNode.insertBefore(moldura, alvo);
      moldura.appendChild(pre);
      pre.classList.add('pt-term-pre');
      if (alvo !== pre) alvo.parentNode.removeChild(alvo);
    });
  }

  // Páginas React chamam de novo depois de montar o conteúdo (aplica ignora blocos já convertidos).
  window.ptTerminal = aplica;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', aplica);
  else aplica();
})();
