# Cris Dionísio Podóloga

Landing page do estúdio de podologia Cris Dionísio, feita em Angular com CSS puro e renderização no servidor (SSR) para SEO.

## Requisitos

- Node.js 20.19 ou superior (recomendado: versão LTS mais recente)
- npm

## Rodar localmente

```bash
git clone https://github.com/RaulDionisiodev/cris-dionisio-podologa.git
cd cris-dionisio-podologa
npm install
npm start
```

Abra `http://localhost:4200/` no navegador. A página recarrega sozinha quando você edita os arquivos.

## Gerar a versão de produção

```bash
npm run build
npm run serve:ssr:cris-dionisio
```

O servidor de produção roda em `http://localhost:4000/`.

## Onde editar os dados do estúdio

Telefone, endereço, coordenadas do mapa, horários e domínio do site ficam em `src/app/site.config.ts`.
Os dados de SEO (título, descrição e ficha de negócio local) ficam em `src/index.html`.
Ao publicar com um domínio próprio, atualize também `public/robots.txt` e `public/sitemap.xml`.

## Estrutura

- `src/app/components/` — cabeçalho, seção principal, serviços, endereço e rodapé
- `src/styles.css` — cores, fontes e estilos globais
- `public/images/` — imagens em WebP
