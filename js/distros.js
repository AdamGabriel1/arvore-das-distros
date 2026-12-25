// A família de cada distro, com a posição no desenho: a = tela larga (1200x900), b = tela estreita (700x1100).
// gosto: 3 favorita, 2 gosto muito, 1 já experimentei. nota: palavras minhas, vindas do perfil; sem nota, nada aparece.
export const FAMILIAS = { linux: 'var(--linux)', arch: 'var(--arch)', debian: 'var(--debian)', fedora: 'var(--fedora)', nix: 'var(--nix)' };
const d = (id, nome, pai, familia, a, b, resto = {}) => ({ id, nome, pai, familia, a, b, ...resto });
export const NOS = [
  d('linux', 'Linux', null, 'linux', [600, 880], [350, 1085]),
  d('debian', 'Debian', 'linux', 'debian', [400, 590], [215, 800]),
  d('ubuntu', 'Ubuntu', 'debian', 'debian', [255, 495], [150, 660]),
  d('mint', 'Linux Mint', 'ubuntu', 'debian', [95, 580], [85, 800], { gosto: 3, oque: 'Feita sobre o Ubuntu, com o ambiente Cinnamon.' }),
  d('zorin', 'Zorin OS', 'ubuntu', 'debian', [85, 385], [80, 545], { gosto: 2, oque: 'Feita sobre o Ubuntu, com um visual familiar para quem vem do Windows.' }),
  d('pop', 'Pop!_OS', 'ubuntu', 'debian', [225, 285], [215, 500], { gosto: 2, oque: 'Feita sobre o Ubuntu pela System76, que fabrica computadores com Linux.' }),
  d('arch', 'Arch Linux', 'linux', 'arch', [560, 420], [330, 520], { gosto: 3, oque: 'Instala a base e deixa a montagem com você.', nota: 'Gosto da filosofia de fazer você mesmo e manter simples. Ter controle total do sistema é libertador.' }),
  d('endeavour', 'EndeavourOS', 'arch', 'arch', [380, 385], [205, 385], { gosto: 1, oque: 'Perto do Arch puro, com instalador gráfico.' }),
  d('manjaro', 'Manjaro', 'arch', 'arch', [405, 215], [235, 260], { gosto: 1, oque: 'Feita sobre o Arch, com repositórios próprios.' }),
  d('big', 'BigLinux', 'manjaro', 'arch', [305, 90], [95, 170], { gosto: 3, oque: 'Distro brasileira, feita sobre o Manjaro.' }),
  d('arco', 'Arco Linux', 'arch', 'arch', [520, 90], [265, 85], { gosto: 3, oque: 'Feita sobre o Arch, para aprender a montar o próprio sistema.' }),
  d('garuda', 'Garuda Linux', 'arch', 'arch', [655, 215], [385, 235], { gosto: 2, oque: 'Feita sobre o Arch, com cópias do sistema prontas para voltar atrás.' }),
  d('cachy', 'CachyOS', 'arch', 'arch', [745, 80], [450, 85], { gosto: 3, atual: true, oque: 'Feita sobre o Arch, com pacotes otimizados para processadores recentes.', nota: 'É a que uso hoje, com o niri.' }),
  d('fedora', 'Fedora', 'linux', 'fedora', [800, 575], [480, 780], { gosto: 3, oque: 'Usei a edição Workstation, com o GNOME.' }),
  d('nobara', 'Nobara', 'fedora', 'fedora', [800, 365], [440, 600], { gosto: 1, oque: 'Um Fedora modificado para jogos e criação de conteúdo.' }),
  d('ublue', 'Universal Blue', 'fedora', 'fedora', [960, 440], [560, 570]),
  d('bluefin', 'Bluefin', 'ublue', 'fedora', [935, 215], [505, 410], { gosto: 2, oque: 'Da Universal Blue, com GNOME e um sistema que se atualiza por imagens.' }),
  d('aurora', 'Aurora', 'ublue', 'fedora', [1100, 270], [620, 350], { gosto: 1, oque: 'Da Universal Blue, com KDE Plasma.' }),
  d('bazzite', 'Bazzite', 'ublue', 'fedora', [1120, 460], [625, 495], { gosto: 1, oque: 'Da Universal Blue, voltada para jogos.' }),
  d('nixos', 'NixOS', 'linux', 'nix', [1050, 680], [600, 900], { gosto: 3, oque: 'O sistema inteiro é descrito em arquivos, e dá para refazê-lo igual em outra máquina.', nota: 'Foi a base da minha pesquisa no IFAM: preparar 10 computadores caiu de 840 para 120 minutos.', link: ['Ler a pesquisa', 'https://adamgabriel1.github.io/projeto-nix-showcase/'] }),
];
export const GOSTO = ['', 'Já experimentei', 'Gosto muito', 'Uma das favoritas'];
const por = new Map(NOS.map(n => [n.id, n]));
export const distros = NOS.filter(n => n.gosto);
/** Do Linux até a distro. */
export function caminho(id) { const r = []; for (let n = por.get(id); n; n = por.get(n.pai)) r.unshift(n); return r; }
/** Quantas pontas um galho sustenta: dá a grossura. */
export function peso(id) { const f = NOS.filter(n => n.pai === id); return f.length ? f.reduce((s, n) => s + peso(n.id), 0) : 1; }
