# Árvore das distros

As 16 distros Linux por onde já passei, na árvore da família de cada uma. Os galhos mostram de onde cada distro veio e o tamanho do fruto mostra quanto eu gosto dela. Toque em um fruto para ver o caminho até o Linux.

O endereço guarda a distro escolhida: `#nixos` abre direto nela.

## Rodar

    python3 -m http.server 8000     # abra http://localhost:8000
    npm test                        # Node 22 ou mais novo

Sem dependências e sem build.

## Mudar

Tudo está em `js/distros.js`. `oque` descreve a distro e `nota` é a minha opinião: hoje só Arch, CachyOS e NixOS têm. Escreva `nota: '...'` em outra e ela aparece na ficha. Os testes avisam se um fruto novo encostar em outro.

## Publicar

Em Settings, Pages, escolha "GitHub Actions" como fonte. Cada push na `main` testa e publica.

Visual: `css/tokens.css`, `components.css` e `tema.css` são cópias do design system do [portfolio](https://github.com/AdamGabriel1/portfolio) usadas no blog. Só `css/styles.css` é deste site.

## Licença

MIT. Veja [LICENSE](LICENSE).
