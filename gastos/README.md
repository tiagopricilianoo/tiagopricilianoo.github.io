# Meus Gastos

App web de controle de gastos feito pra morar na tela de início do iPhone. Abre em tela cheia, funciona sem internet e guarda os dados só no aparelho.

Feito por Elder Tiago Priciliano Ruas.

## O que ele faz

- Resumo do mês: quanto já foi, quanto sobra do orçamento, a marca do "ideal até hoje" e a previsão de como o mês fecha
- Lançamento rápido de gastos e entradas (Pix, débito, crédito, dinheiro), com atalhos pros lançamentos mais frequentes
- Compra parcelada no crédito: lança uma parcela por mês
- Lançamentos fixos (internet, Netflix, salário...) que se lançam sozinhos todo mês
- Categorias com cor, ícone e limite mensal
- Extrato com busca em todos os meses e filtros
- Histórico dos últimos 6 meses e comparação com o mês anterior
- Backup em arquivo (.json), restauração e exportação pra planilha (.csv)
- Desfazer depois de salvar ou excluir, tema claro e escuro automático

## Publicar no GitHub Pages (de graça)

1. No GitHub, crie um repositório público chamado `gastos`.
2. Clique em **Add file → Upload files**, arraste tudo o que está nesta pasta (`index.html`, `manifest.json`, `sw.js` e as pastas `icons` e `fonts`) e confirme em **Commit changes**.
3. Vá em **Settings → Pages**. Em *Build and deployment*, escolha **Deploy from a branch**, branch **main**, pasta **/ (root)**, e salve.
4. Em um ou dois minutos o app fica no ar em `https://tiagopricilianoo.github.io/gastos/`.

## Instalar no iPhone

1. Abra o link no **Safari**.
2. Toque em **Compartilhar** e depois em **Adicionar à Tela de Início**.
3. Abra pelo ícone novo. Ele roda em tela cheia e sem depender de internet.

## Sobre os dados

- Ficam só no iPhone (armazenamento local do app). Nada vai pra servidor nenhum, nem pro GitHub.
- Se você apagar o ícone da tela de início, os dados vão junto. De vez em quando use **Ajustes → Salvar backup** (dá pra mandar pro Arquivos, iCloud Drive ou WhatsApp).
- Pra levar os dados pra outro aparelho: salve o backup num e use **Restaurar backup** no outro.
- Na primeira vez o app abre com dados de exemplo. Toque em **Começar do zero** pra limpar.

## Atualizar o app

Mudou algum arquivo? Troque a versão na linha `const VERSION` do `sw.js` (por exemplo `meus-gastos-v1.0.1`) e suba de novo. O iPhone pega a versão nova quando o app for aberto com internet (às vezes só na segunda abertura).
