# MC Lavagem Automotiva: site

Esta branch guarda só o site pronto da MC Lavagem Automotiva, publicado pelo Netlify.
Ela não tem relação com a `main` (portfólio e app MC AutoCare) e não é publicada pelo GitHub Pages.

- `site/`: o site estático pronto, que é o que vai ao ar.
- `netlify.toml`: manda o Netlify publicar a pasta `site/` sem build e deixa os arquivos com hash no cache por 1 ano.

## Atualizar

1. No projeto do site (Next.js), rode `npm run build`.
2. Troque o conteúdo de `site/` pelo da pasta `out/`.
3. Faça commit e push nesta branch. O Netlify publica sozinho.

## Netlify

Projeto ligado a este repositório, na branch `mclavagem`, sem base directory e sem build command: o `netlify.toml` já diz qual pasta publicar.
