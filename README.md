# Fashion Ecommerce Frontend Foundation

Production-ready starter structure for a fashion ecommerce frontend using:

- Next.js App Router
- TypeScript
- Tailwind CSS
- ESLint + Prettier
- Typed domain models
- Mock-data-backed service layer

## Suggested setup

```bash
npm install
npm run dev
```

## Package notes

- `next`, `react`, `react-dom`: application runtime.
- `tailwindcss`, `postcss`, `autoprefixer`: styling pipeline.
- `typescript`, `@types/*`: strict typing.
- `eslint`, `eslint-config-next`, `eslint-config-prettier`: linting baseline.
- `prettier`, `prettier-plugin-tailwindcss`: formatting consistency.
- `clsx`, `tailwind-merge`: safe className composition.
- `react-hook-form`, `zod`: reserved for scalable form handling.

## Structure highlights

- `src/app`: routes and route-group layouts.
- `src/components/ui`: reusable UI primitives.
- `src/components/shared`: cross-feature shared presentation.
- `src/features`: domain-focused sections and page compositions.
- `src/data/mock`: realistic mock data separated by concern.
- `src/services`: async data access layer ready to swap with real APIs.
- `src/types`: reusable domain types.
- `src/utils`: formatting and shared helpers.
