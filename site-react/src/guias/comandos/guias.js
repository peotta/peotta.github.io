// Guias de comandos para administração de redes (guias/linux.html e guias/windows-redes.html).
// nota aceita HTML simples (b, strong).
export const GUIAS = {
  linux: {
    arquivo: 'guias/linux.html',
    eyebrow: 'Linux • Shell • Redes • Operação • Troubleshooting',
    titulo: 'Comandos Linux para Administração de Redes',
    brandSub: 'guias / comandos Linux',
    nota:
      '<b>Boa prática:</b> comandos de consulta podem ser usados livremente em laboratórios. Comandos que alteram IP, rotas, firewall, interfaces, serviços ou NAT devem ser testados antes e aplicados com controle de mudança. Comandos com <strong>sudo</strong> exigem privilégios administrativos.',
    vejaTambem: { href: '/guias/windows-redes.html', label: 'Guia Windows' },
  },
  'windows-redes': {
    arquivo: 'guias/windows-redes.html',
    eyebrow: 'Windows • PowerShell • Redes • Troubleshooting',
    titulo: 'Comandos Windows para Administração de Redes',
    brandSub: 'guias / comandos Windows',
    nota:
      '<b>Boa prática:</b> comandos de consulta podem ser usados livremente em laboratórios. Comandos que alteram IP, rotas, firewall, interfaces, serviços ou políticas devem ser testados antes e aplicados com controle de mudança. Comandos marcados com <strong>[Admin]</strong> requerem prompt elevado.',
    vejaTambem: { href: '/guias/linux.html', label: 'Guia Linux' },
  },
};
