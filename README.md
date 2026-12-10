# Garimpo Digital AI — Site (vitrine)

Vitrine de ofertas Tech até R$ 10.000, com preço verificado
no Pix e link de afiliado. Site estático no GitHub Pages,
repo público `garimpodigital-ai/garimpodigital-ai.github.io`.

- Site no ar: https://garimpodigital-ai.github.io/
- Instagram/Threads: `@garimpodigital_ai`
- Dono: Eduardo. Social Media: **Lule**.

## O que é

O Garimpo Digital AI garimpa ofertas de Tech até R$ 10.000
na Shopee, no AliExpress, na Lomadee e na Awin, com desconto
de verdade e preço verificado todo dia. O site lê um
`db.json` e renderiza Home, Lista e Detalhe — sem produto
fixo no HTML. Cada oferta traz o link de afiliado da fonte.

O site não tem login, conta, pagamento nem carrinho: é só
vitrine. Quem compra, compra na loja da fonte, pelo link de
afiliado. Não temos e-mail de atendimento: o contato é pelas
redes sociais (`@garimpodigital_ai`) e via GitHub Issues
deste repo.

## Páginas

- `index.html` — Home: hero, estatísticas (ofertas no ar,
  menor preço, maior desconto) e destaques do dia.
- `lista.html` — Todas as ofertas, com filtros.
- `produto.html` — Detalhe de um produto.
- `sobre.html`, `privacidade.html`, `termos.html`,
  `contato.html` — páginas de confiança.
- `db.json` — os produtos no ar (gerado pela cadeia, ver
  abaixo). `db-kabum.json` é uma versão guardada, fora do ar.
- `ads.txt` — `google.com, pub-6805149256522140, DIRECT,
  f08c47fec0942fa0` (no ar desde 2026-12-08 00:06).
- `assets/css/style.css` — estilo do site (laranja Shopee
  #EE4D2D, dark mode).

## De onde vêm os dados

O `db.json` é gerado pela cadeia DEN → DEV → SEO → QA →
MKT → SOC → CEO, 4×/dia (DEN 06:00 / 13:00 / 18:00 /
23:00 BRT; MKT por slot; CEO fecha cada slot). O DEN coleta
candidatos reais nas APIs (Shopee, Lomadee, AliExpress,
Awin) antes de qualquer chamada LLM; o LLM só ordena o pool
— nada é inventado. O DEV valida e grava o `db.json` neste
repo; o push dispara o deploy e o site publica sozinho.

Só entra no `db.json` produto com link de afiliado enviado
pelo Eduardo ou gerado pela API da própria fonte. Se um
passo da cadeia falha, o site fica com o `db.json` de ontem
— nada quebrado é publicado.

## Atualização e deploy

- `.github/workflows/deploy.yml` — publica no GitHub Pages
  a cada push na `main` (+ manual, `workflow_dispatch`).
  No plano gratuito do GitHub, o Pages só funciona se este
  repo for **público** — por isso não há `MEMORY.md` aqui.
- O `db.json` atualiza 4×/dia pela cadeia; o restante do
  site só muda por decisão do Eduardo (via DEV ou pelos
  agentes de front-end FED/UI/UXD/STO/A11Y — ver docs).
- Redes: 1 post/dia — o SOC posta às 19:00 o rascunho do
  slot das 18:00 (decisão do Eduardo, 2026-12-09 12:52).

## Medição e anúncios

- GA4 real instalado (`G-6Q97ZWBSQ6`, nas 7 páginas desde
  2026-12-08 00:09). GTM e Meta Pixel ainda são placeholders
  (`GTM-XXXXXXX` e `000000000000000`, sem ID real).
- AdSense: `ads.txt` no ar com o Publisher ID real
  `pub-6805149256522140` (mesma conta do projeto Clima RS).
  O código de verificação `ca-pub-...` ainda NÃO está nas
  páginas (elas trazem o placeholder comentado
  `ca-pub-XXXXXXXXXXXXXXXX`) e o Auto Ads segue comentado.
  Falta o Eduardo conectar o site no AdSense — só então se
  cola o código e se descomenta o Auto Ads.
- Espaços de anúncio preparados e vazios: 3 slots `.ad-slot`
  (1 no header ao lado da logo na home, 2 no rodapé — lista
  e produto), com CSS `.ad-slot:empty { display: none; }` —
  nada aparece até o código entrar.

## Regras duras (valem sempre)

- **NUNCA inventar preço, desconto, avaliação ou link de
  afiliado.**
- **ANÚNCIOS DISCRETOS** (regra do Eduardo, 2026-12-07
  23:59): anúncios só no rodapé ou no header, ao lado da
  logo; discretos, sem poluir o visual, sem pop-up saltante,
  sem intersticial, **NUNCA cobrindo o conteúdo**.
- **Teto de preço R$ 10.000** nas ofertas do site.
- **Eduardo é pessoa física (PF, não CNPJ).**
- **Desafio:** gerar pelo menos **US$ 10 até 31/12/2026**,
  com reporte honesto do progresso.
- Credencial nenhuma vai para chat, código, `db.json` ou
  memória.

## Estado atual (2026-12-10)

- Site no ar, com o `db.json` atualizado pela cadeia 4×/dia.
- Scheduler do GitHub: falhou o dia todo em 2026-12-09 (0
  runs agendadas) e voltou em 2026-12-10 com atrasos (slot
  das 06:00 disparou sozinho às 06:10:58; slot das 23:00 de
  ontem ~4h atrasado).
- 1º post do SOC em 2026-12-09 21:44 — só no Instagram
  (Threads falhou, token inválido, erro 190, issue #3 em
  `garimpodigital-ai-soc`).

## Pendências (só o Eduardo resolve)

- **Conectar o site no AdSense** (código de verificação
  `ca-pub` nas páginas + descomentar o Auto Ads) — só quando
  ele iniciar a conexão; cada ativação de unidade de anúncio
  só com aprovação dele.
- **GTM e Meta Pixel reais** (hoje placeholders, sem ID).
- Documentação completa do projeto: repo
  `garimpodigital-ai-docs` (privado), docs 01–18 + protocolo
  de comunicação determinística.
