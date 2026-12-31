# Cientista de Papel

**Acesse aqui: https://mnc-uff.github.io/oficina**

Monte a sua cientista de papel! Escolha cabelo, rosto, roupas, acessórios e cores, veja a boneca em 3D e baixe o molde em PDF para imprimir, recortar, dobrar e montar.

Feito para as oficinas do projeto **Meninas nas Ciências (UFF)**. Conheça o projeto: https://meninasnasciencias.uff.br/

O app está em **português e inglês**: troque no botão **PT / EN**, no alto da página. *Available in Portuguese and English (PT / EN button at the top of the page).*

## Como usar

1. Abra o link acima no navegador (computador ou celular).
2. Monte a boneca nos menus **Cabelo**, **Rosto**, **Corpo** e **Acessórios**. Gire a boneca em 3D para conferir.
3. Na parte **Imprimir**, escolha o papel (A4, ou A3 para uma boneca maior) e o tipo de molde (o simplificado é mais rápido de montar, o completo fica mais firme, o plano é a boneca de frente, só para recortar, e o de vestir traz a boneca e as roupas separadas).
4. Clique em **Baixar PDF** e imprima em **tamanho real (100%)**, sem "ajustar à página".
5. Recorte nas linhas contínuas, dobre nas tracejadas e cole nas abas brancas. No molde plano, é só recortar pelo contorno. No de vestir, recorte tudo, dobre as abas das roupas para trás da boneca (sem cola) e cole o cabelo por último, só na cabeça.

Dica: o **código da boneca** guarda todas as escolhas. Copie o código para salvar ou compartilhar a boneca, e cole depois para abrir a mesma boneca de novo.

## Crie os seus modelos

Você pode desenhar o seu próprio **cabelo**, **estampa de camisa** ou **marca no rosto**:

1. Baixe os modelos de desenho na pasta [`kit`](kit) (lá tem um guia passo a passo).
2. Desenhe por cima do modelo e salve como **PNG com fundo transparente** ou **SVG**, no mesmo tamanho.
3. No app, abra o botão **⋯** > **Meus modelos**, escolha onde entra, envie o arquivo e dê um nome.

O app aceita só PNG ou SVG de até 5 MB, exatamente no tamanho do modelo daquela parte, e recusa outros arquivos e tamanhos. O modelo fica salvo **só no seu navegador**: nada é enviado para a internet, e ele some se os dados do navegador forem apagados. Quer que o seu desenho entre no app para todo mundo? Mande para **uff.mnc@gmail.com**, e ele pode entrar numa próxima atualização.

## Usar sem o site

Baixe esta pasta (botão verde **Code** > **Download ZIP**), descompacte e abra o arquivo `index.html` no Chrome, Edge ou Firefox.

## O que tem aqui

| Pasta ou arquivo | O que é |
| --- | --- |
| `index.html` | a página do aplicativo |
| `js/` | o programa (`catalog.js` tem todas as opções do menu) |
| `data/` | o modelo da boneca, as texturas e a arte dos cabelos |
| `media/` | a música e o vídeo tutorial |
| `kit/` | modelos de desenho e guia para criar cabelos, estampas e marcas |
| `vendor/` | bibliotecas usadas pela página (3D, PDF e QR code) |

## Créditos

- Programação: Vladimir Martins
- Arte e recursos visuais: Ashley Campos e Vladimir Martins
- Modelo base da boneca: TitanPapercraft, encomendado pelo projeto Meninas nas Ciências
- Música: leemondrop1, encomendada pelo projeto Meninas nas Ciências

Projeto [Meninas nas Ciências (UFF)](https://meninasnasciencias.uff.br/), SIAEX Protocolo 468.1.2024.

**Transparência:** a programação deste aplicativo (a página HTML e o código em JavaScript) foi feita por Vladimir Martins com o auxílio de inteligência artificial (Claude, da Anthropic). A ideia, as decisões, a arte e os testes nas oficinas são da equipe do projeto.

## Como citar

O app tem DOI pelo [Zenodo](https://zenodo.org/), criado a cada versão publicada aqui no GitHub. Os dados para citação estão em [`CITATION.cff`](CITATION.cff) (o GitHub mostra o botão **Cite this repository** ao lado) e em [`.zenodo.json`](.zenodo.json).

Martins, V. P. P. B.; Campos, A. F. O.; Martins, R. S.; Borges, V. M.; Faria-Melibeu, A. C. *Cientista de Papel* (versão 1.0.0). Projeto Meninas nas Ciências, UFF, 2026. Software.

## Licença

O código é propriedade do projeto Meninas nas Ciências. As bonecas e os moldes estão sob a licença [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.pt-br): pode imprimir, usar e adaptar dando o crédito ao projeto, **sem vender**. Detalhes em [LICENSE](LICENSE).
