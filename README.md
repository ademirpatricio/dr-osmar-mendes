<p align="center">
  <img src="public/og-image.jpg" alt="Osmar Mendes, neurologista infantil" width="100%">
</p>

# Dr. Osmar Mendes

Site do Dr. Osmar Mendes, neurologista infantil em Aracaju. Apresenta o trabalho dele com clareza e leva as famílias ao WhatsApp da equipe.

**Prévia:** https://dr-osmar-mendes.malabares.workers.dev

Projetado e construído por [Ademir Patrício](https://github.com/ademirpatricio), da Malabares MKT & TEC. Marca criada pela LetPapa.

## O que ele tem

- Página inicial com quando procurar, o que ele acompanha, quem atende e posts do Instagram.
- Botão de WhatsApp sempre à mão, com a mensagem já escrita.
- Layout próprio para computador, tablet e celular.
- Imagem e texto prontos para quando o link é compartilhado.
- Animações leves, que respeitam quem prefere menos movimento.

## Tecnologias

Astro, com React só onde há interação (o menu). CSS puro, sem biblioteca de estilos. Fontes servidas pelo próprio site. Hospedagem no Cloudflare.

## Como rodar localmente

Você precisa do Node 22.23.4 ou mais novo.

```bash
npm install
npm run dev
```

O site abre em `http://localhost:4321`. Para gerar a versão de produção: `npm run build`. Para conferir essa versão: `npm run preview`.

## Estrutura

```
public/           favicon, imagem de compartilhamento e regras do Cloudflare (_headers)
src/
  assets/         fotos, logos, texturas, ícones e fontes
  components/     partes da página: menu, abertura, seções, rodapé
  dados/          contato e endereços das páginas
  layouts/        estrutura comum a todas as páginas
  pages/          cada arquivo vira uma página do site
  scripts/        animação de entrada
  styles/         cores, fontes e estilos gerais
astro.config.mjs  endereço do site, fontes e ajustes de desempenho
wrangler.jsonc    configuração do Cloudflare
```

## Onde mudar o quê

- WhatsApp, Instagram, endereço e registro médico: `src/dados/contato.js`
- Links do menu e do rodapé: `src/dados/paginas.js`
- Cores e tamanhos de texto: `src/styles/global.css`
- Posts do Instagram: lista no início de `src/components/Instagram.astro`

## Publicação

Cada push na branch `main` publica o site no Cloudflare. Antes do push, rode `npm run build` para conferir.

## Créditos e direitos

- Ícones: [Lucide](https://lucide.dev) e [Simple Icons](https://simpleicons.org).
- Fontes: Coustard e Red Hat Display, com licença aberta (OFL).
- Fotos, textos e marca pertencem ao Dr. Osmar Mendes. O uso depende de autorização.
