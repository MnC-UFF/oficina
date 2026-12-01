# Cientista de Papel

**Acesse aqui: https://mnc-uff.github.io/oficina**

Monte a sua cientista de papel! Escolha cabelo, rosto, roupas, acessórios e cores, veja a boneca em 3D e baixe o molde em PDF para imprimir, recortar, dobrar e colar.

Feito para as oficinas do projeto **Meninas nas Ciências (UFF)**.

## Como usar

1. Abra o link acima no navegador (computador ou celular).
2. Monte a boneca nos menus **Cabelo**, **Rosto**, **Corpo** e **Acessórios**. Gire a boneca em 3D para conferir.
3. Na aba **Molde**, escolha o papel (A4, ou A3 para uma boneca maior) e o tipo de molde (o simplificado é mais rápido de montar, o completo fica mais firme).
4. Clique em **Baixar PDF** e imprima em **tamanho real (100%)**, sem "ajustar à página".
5. Recorte nas linhas contínuas, dobre nas tracejadas e cole nas abas brancas.

Dica: o **código da boneca** guarda todas as escolhas. Copie o código para salvar a boneca ou compartilhar, e cole depois para abrir a mesma boneca de novo.

## Usar sem o site (arquivo HTML)

Baixe esta pasta (botão verde **Code** > **Download ZIP**), descompacte e abra o arquivo `index.html` no Chrome, Edge ou Firefox. Na primeira vez é preciso estar com internet.

## Adicionar novos cabelos, roupas ou acessórios

Todas as opções do menu ficam no arquivo `js/catalog.js`. Para criar uma nova:

1. Copie uma opção parecida que já existe e mude o `id` e o nome (`label`).
2. Troque o desenho (SVG) pelo novo. Os modelos de desenho de cada parte da boneca estão em `data/templates/`.
3. Salve e recarregue a página: a opção nova aparece sozinha no menu, na boneca 3D e no molde.

## Créditos

- Arte e recursos visuais: Ashley Campos e Vladimir Martins
- Programação: Vladimir Martins
- Modelo base da boneca: TitanPapercraft, encomendado para o projeto
- Código de propriedade do projeto Meninas nas Ciências (UFF)
- As bonecas são licenciadas em CC BY-NC-SA: uso livre para fins não comerciais, **venda proibida**.
