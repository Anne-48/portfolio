# anne48.dev

Portfólio pessoal, bilíngue (português e inglês). Live em [anne48.dev](https://anne48.dev).

> English: [README.md](README.md)

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS v4
- SQLite (`node:sqlite`) para o catálogo de projetos, populado a partir do DynamoDB
- MariaDB para analytics
- Nodemailer (formulário de contato), Cloudflare Turnstile (anti-spam)
- Vitest, ESLint, pnpm
- Hospedado na Hostinger (Node.js), DNS e borda na Cloudflare

## Arquitetura

O backend segue o formato hexagonal (portas e adaptadores), então o núcleo não depende de nenhum banco ou serviço.

```
src/
  app/[locale]/      páginas e rotas
  components/        UI, incluindo os ícones de tags (components/tags)
  i18n/              traduções e caminhos por idioma
  proxy.ts           roteamento de idioma
  server/
    core/            domínio e casos de uso
    ports/           interfaces (projects, contact, analytics)
    adapters/        sqlite, mariadb, smtp, turnstile
    container.ts     liga os adaptadores às portas
    env.ts           validação das variáveis de ambiente
public/tags/         ícones SVG das tecnologias
scripts/             checagens do projeto (envs, svgs, tags, smoke)
tests/               testes unitários
```

## Internacionalização

O português é servido sem prefixo (`/`) e o inglês em `/en`.

## Scripts

```bash
pnpm dev          # servidor de desenvolvimento
pnpm build        # build de produção
pnpm start        # roda o build de produção
pnpm seed         # monta o catálogo SQLite a partir do DynamoDB
pnpm build:host   # seed + build, usado na hospedagem
pnpm typecheck
pnpm lint
pnpm test
pnpm check:envs   # variáveis obrigatórias presentes
pnpm check:svgs   # ícones das tags seguem o padrão
pnpm check:tags   # toda tag do banco tem ícone
pnpm testcheck    # todos os anteriores
```

## Ícones das tags

Cada ícone em `public/tags` segue o mesmo formato: `viewBox` quadrado, fundo `#292d3b` e limite de tamanho, validados pelo `scripts/check-svgs.sh`. As fontes e licenças estão na página de créditos do site e em `src/components/tags/tags.ts`.

Os ícones são logos e marcas dos respectivos donos, usados apenas para identificar as tecnologias. Eles não são cobertos pela licença deste repositório.

## Licença

Todos os direitos reservados. O código é público para leitura e estudo, mas não pode ser copiado, modificado, redistribuído ou publicado. Veja [LICENSE](LICENSE).

## Autoria

Anne S. Pinheiro Lima

- Site: [anne48.dev](https://anne48.dev)
- GitHub: [Anne-48](https://github.com/Anne-48)
- LinkedIn: [anne-s-pinheiro-lima](https://www.linkedin.com/in/anne-s-pinheiro-lima)
- E-mail: [contato@anne48.dev](mailto:contato@anne48.dev)
