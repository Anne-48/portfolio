# anne48.dev

Personal portfolio, bilingual (Portuguese and English). Live at [anne48.dev](https://anne48.dev).

> Português: [README.pt-BR.md](README.pt-BR.md)

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS v4
- SQLite (`node:sqlite`) for the project catalog, seeded from DynamoDB
- MariaDB for analytics
- Nodemailer (contact form), Cloudflare Turnstile (anti-spam)
- Vitest, ESLint, pnpm
- Hosted on Hostinger (Node.js), DNS and edge on Cloudflare

## Architecture

The backend follows a hexagonal (ports and adapters) layout, so the core does not depend on any database or service.

```
src/
  app/[locale]/      pages and routes
  components/        UI, including the tag icons (components/tags)
  i18n/              translations and locale paths
  proxy.ts           locale routing
  server/
    core/            domain and use cases
    ports/           interfaces (projects, contact, analytics)
    adapters/        sqlite, mariadb, smtp, turnstile
    container.ts     wires adapters to ports
    env.ts           environment validation
public/tags/         SVG icons for technology tags
scripts/             project checks (envs, svgs, tags, smoke)
tests/               unit tests
```

## Internationalization

Portuguese is served without a prefix (`/`) and English under `/en`.

## Scripts

```bash
pnpm dev          # development server
pnpm build        # production build
pnpm start        # run the production build
pnpm seed         # build the SQLite catalog from DynamoDB
pnpm build:host   # seed + build, used on the host
pnpm typecheck
pnpm lint
pnpm test
pnpm check:envs   # required variables are present
pnpm check:svgs   # tag icons follow the standard
pnpm check:tags   # every tag in the database has an icon
pnpm testcheck    # all of the above
```

## Tag icons

Each icon in `public/tags` uses the same format: square `viewBox`, `#292d3b` background and a file size limit, enforced by `scripts/check-svgs.sh`. Sources and licenses are listed on the site's credits page and in `src/components/tags/tags.ts`.

The icons are logos and trademarks of their respective owners, used only to identify the technologies. They are not covered by this repository's license.

## License

All rights reserved. The source is public so it can be read and studied, but it may not be copied, modified, redistributed or deployed. See [LICENSE](LICENSE).

## Author

Anne S. Pinheiro Lima

- Website: [anne48.dev](https://anne48.dev)
- GitHub: [Anne-48](https://github.com/Anne-48)
- LinkedIn: [anne-s-pinheiro-lima](https://www.linkedin.com/in/anne-s-pinheiro-lima)
- Email: [contato@anne48.dev](mailto:contato@anne48.dev)
