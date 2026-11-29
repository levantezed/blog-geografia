# Rosa-dos-Ventos — Blog de Geografia (por Davi Levanteze e Gustavo Camargo)

Site 100% estático: HTML, CSS e JavaScript puro. Sem banco de dados, sem servidor, sem instalação.

## Como ver o site
Dê dois cliques em `index.html` (abre no navegador). Não precisa de internet.

## Estrutura
```
index.html              página inicial (cartões dos artigos)
artigos/                um arquivo HTML por artigo
  _modelo-artigo.html   modelo comentado para novos artigos
css/style.css           todo o visual (cores no topo do arquivo)
js/script.js            menu do celular e barra de leitura
assets/rosa.svg         rosa-dos-ventos (logo)
assets/imagens/         coloque aqui as imagens de capa
```

## Como colocar uma imagem de capa
1. Salve a imagem em `assets/imagens/` (sugestão: 1600 × 900 px, nome sem espaços).
2. No **artigo**, dentro de `<figure class="capa">`, troque o comentário pela tag `<img>`:
   `<figure class="capa"><img src="../assets/imagens/camadas-da-terra.jpg" alt="Descrição"></figure>`
3. No **cartão** do `index.html`, faça o mesmo (o caminho começa em `assets/`, sem `../`):
   `<div class="capa"><img src="assets/imagens/camadas-da-terra.jpg" alt="Descrição"></div>`

Dica: no próprio arquivo, o texto `<!-- <img ...> -->` já traz a linha pronta. Basta apagar `<!--` e `-->` e ajustar o nome.

## Como preencher as 3 questões
Em cada artigo, na seção "Teste seus conhecimentos", escreva:
- o enunciado dentro de `<p class="enunciado" ...></p>`;
- cada alternativa dentro de um `<li ...></li>`;
- a resposta e a resolução dentro de `<div class="resposta-corpo" ...></div>`.

Os textos cinza em itálico (“Enunciado da questão 1”) só aparecem enquanto o campo está vazio; somem sozinhos quando você escrever.

## Como adicionar um novo artigo
1. Copie `artigos/_modelo-artigo.html` e renomeie, por exemplo, `artigos/relevo-brasileiro.html` (sem espaços nem acentos).
2. Abra o novo arquivo e edite as áreas numeradas (1 a 6): data, título, subtítulo, imagem, conteúdo e questões. Pode apagar os comentários depois.
3. Troque também o `<title>` e a `description` no início do arquivo.
4. No `index.html`, copie um bloco `<article class="cartao">...</article>` e cole **acima do primeiro** (o mais recente fica no topo). Altere data, título, descrição e o link `href="artigos/relevo-brasileiro.html"`.

## Publicar na internet (grátis)
- **GitHub Pages:** suba a pasta para um repositório → Settings → Pages → Branch `main` → Save.
- **Netlify:** acesse app.netlify.com/drop e arraste a pasta `Rosa-dos-Ventos`.
Nos dois casos, o link gerado já pode ser enviado ao professor.
