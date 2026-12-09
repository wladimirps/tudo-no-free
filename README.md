# Tudo no Free — código do site

Código do site **Tudo no Free** (apps open source do GitHub), rodando como
Cloudflare Worker `meu-site-34podv` em
https://meu-site-34podv.wladimirps.workers.dev/ (futuro:
https://apps.tudonofree.com).

> Este repositório guarda o **pacote implantado** (build Astro + EmDash CMS),
> baixado da Cloudflare via API em 08/12/2026 — não o projeto-fonte original.
> É ele que permite versionar e republicar o site a partir daqui.

## Como funciona o deploy

Todo `push` na branch `main` dispara o workflow
`.github/workflows/deploy.yml`, que publica o Worker na Cloudflare
usando o segredo `CLOUDFLARE_API_TOKEN` do repositório. Também dá para
disparar manualmente na aba Actions (workflow_dispatch).

## Estrutura

- `entry.mjs` + `chunks/` + `virtual_astro_middleware.mjs` — o Worker
  (Astro 5 + EmDash CMS v1.7.0, pacote compilado).
- `public/` — arquivos estáticos servidos pela binding `ASSETS`
  (JS/CSS do build, fontes e imagens).
- `wrangler.toml` — nome, entry, compatibilidade e bindings:
  D1 `DB` (meu-site-34podv-db), R2 `MEDIA` (meu-site-34podv-media),
  KV `SESSION` (meu-site-34podv-sessions).

## O conteúdo NÃO está aqui

Posts, páginas, categorias, imagens enviadas e usuários ficam no banco
de dados (D1), no R2 e no KV — ou seja, no painel admin do site
(`/_emdash/admin`). Editar o site pelo admin não muda este repositório,
e mudar este repositório não apaga o conteúdo do banco.

## Arquivos binários (.b64)

Fontes (`.woff2`) e imagens (`.png`) são guardadas como texto base64
(`*.b64`) porque o envio ao GitHub é feito em lotes de texto. O workflow
de deploy as decodifica de volta para binário antes de publicar.
Não edite os `.b64` à mão: troque o arquivo original e gere o `.b64`
com `base64 -w0 arquivo > arquivo.b64`.

## Para mudar o tema (ex.: tirar os restos do "SiteSemHosting")

Os textos do tema (cabeçalho, rodapé, modal de captura) estão dentro
dos arquivos em `chunks/` — procure por `SiteSemHosting` e
`Bruno Medeiros` e ajuste. Depois é só commitar na `main`: o deploy é
automático. Teste sempre no endereço `*.workers.dev` antes de apontar
o domínio definitivo.
