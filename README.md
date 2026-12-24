# Portfólio de Marcos Vinícius Bento

Site pessoal com carreira, produtos e trajetória, em português e inglês. *A bilingual portfolio, in Portuguese at `/` and in English at `/en`.*

No ar em <https://marcdev.vercel.app>.

## Tecnologias

- [Next.js 16](https://nextjs.org) com App Router e React 19
- TypeScript em modo `strict`
- Tailwind CSS 4
- Three.js para as cenas 3D
- Playwright para os testes de ponta a ponta

## Rodar

Requer Node.js 24, a mesma versão fixada para a Vercel em `engines`, no `package.json`.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Comando | O que faz |
| --- | --- |
| `npm run build` | Gera a versão de produção |
| `npm start` | Serve a versão de produção |
| `npm run typecheck` | Confere os tipos sem gerar arquivos |
| `npm run lint` | Roda o ESLint |
| `npm test` | Testa a versão de produção no Chrome instalado, em desktop e celular. Rode `npm run build` antes |

## Onde mexer

| Para mudar | Arquivo |
| --- | --- |
| Textos em português | `lib/i18n/pt.ts` |
| Textos em inglês | `lib/i18n/en.ts` |
| Links de contato, endereço do site e créditos dos modelos | `lib/site.ts` |
| Cores dos modos dev e professor | `app/globals.css` |
| Ícone de cada produto | `components/Products.tsx` e `public/images/` |

## Decisões

**Um dicionário tipado por idioma.** `pt.ts` e `en.ts` implementam a mesma interface `Dictionary`, em `lib/i18n/types.ts`. Se um campo existir em um idioma e faltar no outro, o build falha. O TypeScript garante a estrutura, mas não o tamanho das listas: ao incluir um emprego ou projeto, inclua nos dois arquivos.

**Uma URL por idioma, sem redirecionamento automático.** Cada versão pode ser compartilhada e indexada. As tags `hreflang` avisam aos buscadores que as duas páginas são traduções uma da outra.

**Dois layouts raiz.** `app/(pt)` e `app/(en)` são grupos de rotas: os parênteses organizam as pastas sem aparecer na URL. Cada um define o próprio `<html lang>`, que leitores de tela usam para escolher a pronúncia, e as páginas continuam estáticas. Por não haver um layout único, o 404 usa `global-not-found.tsx`, recurso ainda experimental do Next.js.

**JavaScript só onde há interação.** A página é composta de Server Components. Só o seletor de modo e a cena 3D são Client Components, e o Three.js é carregado em um arquivo separado.

**Modelos 3D comprimidos.** Os originais somavam 108 MB e agora somam menos de 2 MB. Para trocar um modelo, comprima antes de publicar:

```bash
npx @gltf-transform/cli optimize entrada.glb public/models/saida.glb --compress meshopt --texture-compress webp --texture-size 1024
```

## Publicação

O site é hospedado na Vercel. A branch `main` é a versão de produção.

- **CI (integração contínua):** a cada push, o GitHub Actions roda lint, build, tipos e testes. A configuração está em `.github/workflows/ci.yml`.
- **CD (entrega contínua):** a Vercel publica a `main` em produção e cria uma prévia para as outras branches.

Os dois rodam em paralelo: a Vercel não espera o CI. Confira o resultado na branch antes de juntar na `main`.

## Créditos

Modelos 3D sob [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), comprimidos a partir dos originais:

- [Sci-fi Computer](https://sketchfab.com/3d-models/sci-fi-computer-71daf747a9b54b9299cc495533141eb5), de Tuuttipingu
- [Basic Classroom](https://sketchfab.com/3d-models/basic-classroom-f65b9ca6e1c443aab928c7b0f4541570), de Kibele

A licença exige o crédito, que também aparece no rodapé do site.
