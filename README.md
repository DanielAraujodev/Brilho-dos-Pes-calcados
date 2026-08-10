# Brilho dos Pés

Front-end de uma loja virtual de calçados, feito como projeto de extensão universitária para o negócio de uma familiar. É um protótipo navegável — produtos e fotos são placeholders, pensado pra depois receber fotos e estoque reais.

## Funcionalidades

- Catálogo de produtos por categoria (tênis, botas, sandálias)
- Página de detalhe com seleção de cor, tamanho e quantidade
- Carrinho de compras, com o conteúdo salvo entre páginas (localStorage)
- Frete grátis automático em compras acima de R$ 200
- Fluxo de checkout simulado: dados pessoais, forma de pagamento (cartão, boleto ou Pix) e confirmação do pedido

## Tecnologias

HTML, CSS e JavaScript puro — sem frameworks e sem back-end.

## Como rodar localmente

Não precisa de servidor nem banco de dados: é só abrir o `index.html` no navegador, ou usar a extensão Live Server do VS Code pra já abrir com um servidor local.

## Estrutura

- `index.html` — página inicial / catálogo
- `produto.html` — detalhe do produto (recebe o id pela URL: produto.html?id=1)
- `carrinho.html` — carrinho de compras
- `checkout.html` — finalizar compra
- `sucesso.html` — confirmação do pedido
- `css/style.css`
- `js/script.js`
- `img/` — imagens do site
