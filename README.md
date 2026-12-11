# Signaldesk

**Less noise. More direction.** A focused customer-feedback workspace with evidence-linked insights, a small action board and live AI analysis.

**Live demo:** https://signaldesk-5xp.pages.dev

## Как пользоваться

1. Откройте готовый пример: выберите тему и проверьте выводы по исходным цитатам. Данные вымышлены; русский пример — перевод сохранённого настоящего AI-разбора.
2. Для своих данных нажмите «Добавить отзывы», вставьте 2–20 отзывов, каждый с новой строки, и запустите AI-анализ. Не используйте конфиденциальные данные.
3. Внутри темы нажмите «Добавить задачу». На «Доске задач» доступны статусы «В планах», «В работе» и «Готово».
4. Кнопка «Скачать бриф» выгружает Markdown с выводами и цитатами. При исчерпании живого лимита готовый пример остаётся доступен.

РУ/EN меняет язык интерфейса и язык следующего живого анализа, а кнопка солнца/луны — тему оформления. Выбор и рабочие данные сохраняются в браузере. Переключение языка не переводит ранее сгенерированные пользовательские результаты.

## Honest provenance

This is a portfolio case study built by Mikhail Shukanov by directing an AI coding agent. It is not a client engagement. Sample feedback is fictional. The initial analysis is an actual Llama 3.3 70B response captured on 11 December 2026, saved with its evidence IDs; it is clearly labeled as a saved AI example, not a new live request. There are no claims of real users, revenue, time savings or business outcomes.

## The workflow

1. Explore 12 fictional notes, or paste 2–20 of your own (one per line).
2. Run live analysis using Llama 3.3 70B on Cloudflare Workers AI.
3. Open any theme to inspect the original source notes. Referenced IDs are validated server-side; semantic accuracy still requires human review.
4. Save suggested explorations to an action board, move them through three statuses, and export a Markdown brief with the original evidence.

Notes, analysis and actions persist in browser local storage, not a cloud database. They are sent to Cloudflare only when the user requests live analysis. Do not submit sensitive information. The public demo allows 10 live requests per UTC day across all visitors and one per minute per IP. A Durable Object atomically reserves this budget before inference; failed inference attempts count too. A read-only status endpoint tells new visitors when today's limit is used up. The saved AI example, evidence, board and export remain usable without inference. Custom notes are never silently replaced: a saved-example preview and export are available, with confirmation before restoring the full example workspace.

## Why this project

Three small directions were considered: a meeting-note action extractor, a job-description/resume matcher, and a feedback-to-decision workspace. Meeting tools bring transcription, recordings and platform integrations into scope; resume matching needs careful handling of personal information and weak scoring claims. Feedback synthesis offers a compact, complete workflow that demonstrates AI integration, product judgment and frontend craft without pretending to replace the person making the decision.

The pattern is current, not a claim of originality. [Dovetail Channels](https://dovetail.com/product/ai-channels/) separates evidence from suggested ideas, and its [Linear integration](https://linear.app/integrations/dovetail) carries customer context into product work. Signaldesk deliberately reduces that space to paste → inspect → decide → export, with no integrations or invented commercial signals.

## Stack

React 19, TypeScript, Tailwind CSS 4, Vite, Lucide icons, Cloudflare Pages, Workers AI and a SQLite-backed Durable Object for the public demo budget. Pages serves the public site and forwards `/api/*` to the Worker through a private service binding. The legacy account-wide workers.dev address and preview URLs are disabled for this Worker only; other account projects are untouched. No credentials ship to the browser.

## Development

Requires Node.js 22 or 24.

```sh
npm install
npm run typegen
npm run build
npm test
npx tsc -p tsconfig.worker.json
```

For frontend work: `npm run dev`. The saved example works without Cloudflare credentials. For full-stack development, build first and run `npm run worker:dev`; this serves the built assets. AI bindings require Cloudflare authentication/remote access. Vite proxies `/api` to port 8787 when both servers run.

```sh
npm run deploy
```

Deploy with Wrangler authenticated to the intended account (`CLOUDFLARE_API_TOKEN` and, if needed, `CLOUDFLARE_ACCOUNT_ID`). The token needs Workers Scripts and Pages write permissions. `npm run deploy:api` updates the private Worker; `npm run deploy:web` uploads the existing build using `pages/wrangler.jsonc`. The first Worker deployment creates the `DemoBudget` SQLite-backed Durable Object binding from the migration in `wrangler.jsonc`. Deployments are manual; CI only checks the code and does not need deployment secrets. The initial Pages deployment used Cloudflare's authenticated API connection because the existing CLI token has Workers-only permissions.

## Checks and limitations

GitHub Actions runs frontend build, generated Worker type checking and meaningful unit checks covering input parsing, fabricated/empty source references, malformed model output and evidence-preserving export. Model results can be incomplete or wrong; suggestions are exploratory, not an automated roadmap. No accounts, team collaboration, external imports, analytics or production adoption claims are included.

Google Fonts is used for DM Sans and Manrope with system fallbacks. Workspace data is device-local and is not synchronized across browsers. Clearing site storage deletes it; export a brief first.
