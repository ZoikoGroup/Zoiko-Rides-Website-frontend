# Rykko — Zoiko Rides website assistant

Rykko is the help assistant on every page of the Zoiko Rides website. It follows the Rykko
design documents 01–12 (scope R0/T0: public, anonymous help) and works in two layers:

| Layer | Always on? | What it does |
|---|---|---|
| **Rules engine** | Yes | Matches questions to 60 approved answers (synonyms, typos, Hinglish, follow-ups, multi-part questions). Instant, free, works offline. |
| **Source search** | Yes | For anything the approved answers don't cover, it searches the whole website (83 pages) and the Doc 02 answer library, then shows the exact sentence with its page link. |
| **AI layer (Groq or Claude)** | Opt-in | Understands free-form and multi-part questions. Every fact must be quoted from a source and verified before it is shown. Falls back to the steps above on any failure. |

Safety detection, secret redaction and the safety links never depend on the AI layer.

## Sources: what Rykko may answer from

| Source | Status | How it is used |
|---|---|---|
| Answer library: `lib/rykko/knowledge.ts`, 60 entries, each with 3–5 detail points | Draft, pending approval | First choice; shown directly |
| Website pages: `lib/rykko/site-index.json` | **Live**: rebuilt after every `npm run build` | Quoted word for word with a link to the page |
| Doc 02 answer library: `lib/rykko/doc-kernels.ts`, F001–F072 | Draft, pending approval | Conservative general guidance; never market values |
| Approved document replies: `lib/rykko/doc-replies.ts`, R01–R15 | Draft, pending approval | Exact wording from Docs 01, 02, 03, 04 and 08 for fares, refunds, holds, fare reviews, card fraud and account limits. Only replies that hold without a live trip; anything with a server placeholder is left out |
| Trips, live tracking, fares, payments, refunds, login and support-case APIs (Docs 03, 05–09) | **Not connected**: the APIs are proposals only, with no endpoint or key yet | Rykko says it cannot see accounts or trips, and points to the app or support |

The list is kept in `lib/rykko/sources.ts`, and `GET /api/rykko/chat` reports it.

### Live data URL store

Use this when Rykko should answer from pages outside this website, such as a help center article,
a service status page or a policy page on another domain. Add each one to
`lib/rykko/live-sources.json`:

```json
{
  "refreshMinutes": 360,
  "urls": [
    { "url": "https://help.zoikorides.com/article/refunds", "label": "Refund policy" },
    { "url": "https://status.zoikorides.com", "label": "Service status" }
  ]
}
```

You can also list URLs in `.env` as `RYKKO_LIVE_SOURCES=https://a.com/x,https://b.com/y`.

How it works:
- **Fetching:** the server fetches each URL (10-second timeout, 2 MB limit) and splits the main
  content into passages by heading. Scripts, navigation, footers and placeholder text are dropped.
- **Refresh:** pages refresh every `refreshMinutes` (default 6 hours, minimum 15 minutes). Answers
  never wait for the network: the last copy is served while a refresh runs in the background. The
  cache is kept in `.next/cache/rykko-live.json`, so it survives restarts, and if a page fails to
  load, the previous copy is kept.
- **Answering:** live pages follow the same rules as website pages. They are quoted word for word
  with a link to the original page, and only when they clearly answer the question. The AI layer
  can use them too, and every quote is still verified.
- **No duplicates:** a live passage whose text the website index already has is dropped, so
  listing pages of this same website (zoikorides.com) adds nothing and never crowds out other
  sources. Tested on 2026-11-17: the production pages /help-center, /lost-item, /payments and
  /rider-safety parsed into 9–19 passages each, and none was new. Add pages hosted elsewhere.
- **Safety:** only listed URLs are fetched, never anything a visitor types. `localhost`, private
  network addresses and non-http(s) links are refused, and there is a cap of 50 URLs.
- **Status:** `GET /api/rykko/chat` returns a `live` section with each URL, whether it loaded,
  how many passages it produced, and any error.

Only add pages that Zoiko Rides owns or has approved. Rykko treats them as trusted sources.

**Live trip data.** When the backend team delivers the Doc 05 `/v1/assistant/*` APIs, each one can
be added as a new source behind sign-in (Doc 07). Until then, Rykko cannot answer
"where is my driver" or "has my refund been processed". It never guesses: it says so and sends the
visitor to the right place.

## How Rykko avoids made-up answers

Every free-text question goes through one pipeline (`app/api/rykko/chat/route.ts`):

1. **Safety gate.** Danger words skip everything else and show emergency guidance. This runs
   again on the server.
2. **AI answer** (only if enabled):
   - The model sees the approved answers plus the 8 most relevant website and Doc 02 passages, and
     nothing else.
   - It must return evidence: the source id and an exact quote for every fact.
   - The **verifier** (`lib/rykko/verify.ts`) rejects the answer if any quote is not found word for
     word in the cited source, if a source id is unknown, or if the answer contains a number or
     email address that isn't in the cited sources.
   - Links come only from the cited sources.
3. **Approved answers.** The rules engine answers only when the matched answer **covers at least
   60% of the question's meaningful words**. "Can I book a bus?" matches "book" but not "bus", so
   it is not answered with the ride booking answer. When two answers fit equally well, the visitor
   chooses. Before matching, polite openers ("Hello Rykko, quick question:", "I was wondering
   whether", "Is there any way to") are removed, and words with the same meaning are made one
   spelling ("billed" = "charged", "rejected" = "failed", "log into" = "login"), so new phrasings
   match without a new keyword each.
   Questions with several parts ("I left my laptop in the car, the driver isn't answering, and
   will I be charged?") are split on "and", commas and question marks, and each part is answered.
   A part that means nothing alone ("will I be charged") is tried again with the topic of the part
   before it ("Lost item"). If a part still has no confirmed answer, Rykko says which part it
   couldn't answer instead of dropping it.
4. **Source quote.** It searches the website and the Doc 02 answers, and shows a result only if:
   - the match is strong (enough key words, with one-word questions matching a page title or
     heading), and
   - the quoted sentence itself contains most of the question's key words.

   The text shown is copied from the source, never generated, and is labelled with where it came from.
5. **Honest fallback.** "I don't have a confirmed answer to that. I only answer from Zoiko Rides'
   published information, and I couldn't find this there, so I won't guess." The visitor gets
   Help Center and Contact links, plus nearby topics clearly labelled as possibly not answering
   the question. Off-topic questions (weather, jokes, poems) end here by design.

Extra rules for quoted sources and AI answers:
- **Website quotes** need all three: at least two key words in the question, every key word in
  the quoted text or its heading, and the section heading containing at least one of them.
  Questions about booking other kinds of service (flights, buses, hotels, food) are never answered
  with a website quote. Placeholder text ("sample", "design preview") is left out of the index.
- **AI answers** also go through a sentence check. At least 75% of each sentence's meaningful
  words must come from the cited sources, so the AI cannot place an unsupported claim next to a
  valid quote. An answer that opens with "Yes" or "No" is rejected unless a source says it.
- **Subject check for AI answers.** Words in the question that are rare across all sources ("dog",
  "Mumbai", "Spanish") must appear in the AI's cited sources. Otherwise the AI is answering
  something else; for example, "Can I bring my dog?" answered from a source about service animals
  is rejected. Time words such as "tomorrow" and "morning" are exempt. The AI
  is told not to infer that something is unavailable just because the sources don't mention it.

**Precision test set.** `npm run test:rykko` includes 28 questions Rykko cannot truly answer,
such as pets, discounts, specific cities, office hours, the CEO, flights and Spanish-speaking
drivers. Every one must end in the honest fallback. The suite also includes questions that must
still be answered, so the rules can't become so strict that the bot answers nothing. Add any wrong
answer reported in production to this list.

## Project record

**1. Initiation: goal.** A website assistant that is faster and safer than typical ride-hailing
help bots. It answers instantly, understands natural questions and never invents prices or
policies. It always offers a route to safety and to human support.

**2. Planning: scope.**
- **In:** public help (riders, drivers, business, fleets), safety routing, page-aware suggestions,
  an optional grounded AI layer, voice input, history, transcript download, dark mode, analytics
  events and an automated quality suite.
- **Out:** login, live trips, fares, payments and refunds. Docs 03 and 05–09 put these behind
  gates G1–G3 and D5, and they need the real backend.

**3. Execution: features.**
- **Welcome screen:** topic cards plus "Suggested for you" questions that change with the page
  (driver pages, business, fleet, safety, airport, payments, help).
- **Answers:** each answer has source-page links, follow-up questions and helpful / not-helpful feedback.
- **Account questions** ("I was charged twice", "where is my driver") get the general policy, then
  a pointer to the app or support. Rykko never claims to see an account.
- **Safety:** danger words (accident, drunk, unsafe, harassed and similar) skip everything else and
  show emergency guidance. The "I need safety help" link is always visible.
- **Privacy:** card numbers, one-time codes and passwords are masked before they are shown, saved
  or sent.
- **Suggestions while typing:** after 3+ letters, up to 3 approved questions that match appear above the text box (`lib/rykko/suggest.ts`). Tap one, or use ↓/↑ and Enter, to get that answer; Escape hides them. Never shown for emergencies (the message must be sent to get safety help) or pet questions (no pet policy).
- **Voice input:** works in Chrome, Edge and Safari. The visitor reviews the text before sending.
- **Other tools:** chat history (kept in this browser's localStorage until the visitor clears it; up to 50 past chats; never stored on the server), transcript download, light and dark themes.
- **Accessibility:** keyboard and screen-reader support, and reduced-motion support.

**4. Monitoring: quality checks.**
- `npm run test:rykko` runs more than 3,800 checks:
  - Knowledge integrity: every link points to a real page, all ids are valid, answers stay short,
    and no answer contains a URL or phone number.
  - A golden set of 2,136 real questions (typos, Hinglish, long messages, trick questions) with the
    answer each should get, run without AI.
  - Multi-part questions: every part is answered or named as unanswered, including parts that end
    in "too" or "as well".
  - Type-ahead suggestions, including that emergencies and pet questions get none.
  - Safety detection, both phrases it must catch and phrases it must not.
  - Redaction of codes, card numbers and passwords.
- `scripts/rykko-ai-cases.json` holds the questions only the AI step can answer. Test them live
  against a running server with AI on (they use Groq quota).
- Latest live run (2026-11-19, all 2,127 test questions sent to the running chatbot): 0 wrong
  answers, 0 errors, 25 honest "no confirmed answer" replies (questions no source answers), about
  30 ms per reply. On 40 new questions it had never seen: 37 exact, 3 acceptable, 0 wrong.
- Usage events (ids only, never message text) are sent as `rykko:event` DOM events and to
  `window.dataLayer` (Google Tag Manager) when that is installed: `rykko_open`, `rykko_answer`,
  `rykko_fallback`, `rykko_safety`, `rykko_feedback` and others.
- Review `rykko_fallback` and `rykko_feedback` (down) events regularly. They show which questions
  need new or better answers.

**5. Closure.** See "Before launch" below.

## Files

```
components/rykko/RykkoWidget.tsx    panel, header, menu, history, launcher (Z icon)
components/rykko/RykkoMessages.tsx  welcome screen, topic cards, bubbles, links, feedback
components/rykko/RykkoComposer.tsx  text box, suggestions while typing, voice input, send
components/rykko/useRykko.ts        chat state, AI call + fallback, storage, transcript
lib/rykko/knowledge.ts              the 60 approved answers  ← business reviews this
lib/rykko/copy.ts                   every fixed sentence Rykko says  ← business reviews this
lib/rykko/intents.ts                rule-based matching
lib/rykko/suggest.ts                type-ahead suggestions
lib/rykko/cities.ts                 active and coming-soon cities (shared with the Locations page)
lib/rykko/conversation.ts           reply building, page-aware suggestions
lib/rykko/safety.ts                 danger detection, secret redaction
lib/rykko/ai-prompt.ts              AI instructions + knowledge base sent to Claude
lib/rykko/retrieval.ts              BM25 search, verbatim snippets, relevance rules
lib/rykko/verify.ts                 hallucination verifier for AI answers
lib/rykko/sources.ts                source registry + server-side search loader
lib/rykko/doc-kernels.ts            Doc 02 answer library (generated from the .docx)
lib/rykko/live-sources.json         live data URL store  ← add approved external pages here
lib/rykko/live.ts                   fetches, caches and refreshes the live URLs (server only)
lib/rykko/html-text.ts              HTML → quotable passages (used by the live store)
scripts/rykko-eval-cases.json       2,136 real-world questions with their expected answers
scripts/rykko-ai-cases.json         questions only the AI step can answer (live testing)
lib/rykko/site-index.json           website text index (generated after each build)
scripts/build-rykko-index.mjs       builds site-index.json from the prerendered pages
lib/rykko/telemetry.ts              analytics events
app/api/rykko/chat/route.ts         AI endpoint (rate limited, validated, falls back)
scripts/test-rykko.mjs              quality checks
public/zoiko-z-mark.png             complete Z mark extracted from public/logo.png (shape-based, not a straight cut)
```

## Adding or changing an answer

1. Edit or add an entry in `lib/rykko/knowledge.ts`: question, short answer, keywords
   (how people actually type it, including misspellings), links to existing pages, and follow-ups.
2. Add the question to the golden set in `scripts/test-rykko.mjs`.
3. Run `npm run test:rykko`, then `npm run lint`.

The AI layer picks up knowledge changes automatically. Website text changes need no action:
`npm run build` regenerates `site-index.json` (or run `npm run rykko:index` after a build).
Commit the regenerated file so the deployed server has it, even before its own build runs.

## Turning on the AI layer

The AI layer is configured in the `.env` file in the project root. Git ignores this file, so it is
never committed. Two providers are supported (`lib/rykko/llm.ts`).

**Current setup: Groq**

```
RYKKO_AI_ENABLED=true
RYKKO_AI_PROVIDER=groq
GROQ_API_KEY=gsk_...                  # console.groq.com/keys
RYKKO_AI_MODEL=openai/gpt-oss-120b
```

- `openai/gpt-oss-120b` is the best model available on the account. It is the largest model,
  with a 131K context, and it supports strict JSON output. The others available are
  `openai/gpt-oss-20b` and `qwen/qwen3.8-27b`.
- **Free-tier limits:** 8,000 tokens per minute, 1,000 requests per day and, the one that binds,
  **200,000 tokens per day** for `openai/gpt-oss-120b`. One AI answer uses about 3,000–5,000 tokens
  (rules, sources and the model's reasoning), so the free tier covers only **about 40–60 AI answers a
  day for the whole site**, and about 2 a minute. Live testing on 2026-11-19 used up the daily
  allowance after roughly 50 AI answers. To make it last:
  - Groq gets a compact prompt: the rules plus only the 6 most relevant sources.
  - The AI is used only where the approved library can't answer: uncovered or unclear questions,
    multi-part questions with an unanswered part, and personal-account questions with no general
    answer. Questions the library answers, and questions with a verified website or Doc 02 quote,
    never reach the AI. This cut AI use on 600 test questions from 429 to 225.
  - After a 429 response, the AI layer pauses until Groq's retry-after time has passed. Visitors
    get approved or sourced answers meanwhile, so nothing breaks when the allowance runs out.
  - **For real public traffic, use Groq's paid Dev tier** (console.groq.com/settings/billing).

**Alternative: Claude**

Set `RYKKO_AI_PROVIDER=anthropic`, `ANTHROPIC_API_KEY=sk-ant-...` and
`RYKKO_AI_MODEL=claude-opus-5-5`. Claude gets the full answer library, prompt-cached, plus
server-side refusal fallback.

**On the live server (GCP VM).** Create the same `.env` file in `/var/www/zoiko-rides/app/`,
then run `npm run build` and `pm2 restart zoiko-rides`. The deploy's `git clean -fd` does not
delete ignored files, so the file survives deploys.

**Check it.** `GET /api/rykko/chat` should return `"ai": true`, the provider and the model. Set
`RYKKO_AI_ENABLED=false` to switch the AI off instantly; the other answer paths keep working.

How it works and what protects it:
- **Grounding:** the model may answer only from the approved answers and the retrieved passages.
  Every fact must carry an exact quote, which the verifier checks before anything is shown (see
  "How Rykko avoids made-up answers").
- **Safety and privacy:** safety questions and redaction are checked again on the server, and never
  go to the model.
- **Limits:** 20 questions per minute per visitor IP (read from `x-forwarded-for` or `x-real-ip`; if the proxy sends neither, all visitors share one bucket of 500 per minute), a 20-second timeout, and one retry on server
  errors. Any failure falls back to the next answer step without the visitor noticing.
- **Data sent:** the redacted question and the last six turns. Nothing is stored server-side.

## Before launch

- [ ] Business approves every answer in `lib/rykko/knowledge.ts` and the wording in `lib/rykko/copy.ts` (Doc 02).
- [ ] Resolve the conflicts between website pages. Rykko leaves these facts out until they are confirmed: driver approval time ("24–48 hours" vs "1–2 business days"), advance booking ("up to 30 days" vs no fixed window), eligible vehicle types (motorcycles/scooters/auto-rickshaws vs sedans/SUVs/minivans), minimum driver age (18 vs varies by market), and the unsupported promises "24/7 support", "investigation within 7–14 business days" and "pickup within 10 minutes".
- [ ] Legal and privacy approve the chat notice and the "Rykko" name (Docs 01, 04).
- [ ] Decide whether to enable the AI layer: model, monthly budget, data-processing agreement (Doc 12).
- [ ] Optional: install Google Tag Manager to collect the `rykko_*` events.

### Go-live on zoikorides.com

- [ ] **GitHub Actions billing.** Deploys run from `.github/workflows/deploy.yml` on every push to
      `main`. They currently fail before starting: "recent account payments have failed or your
      spending limit needs to be increased". An organization owner must fix this under
      Settings → Billing & plans, then re-run the latest "Deploy to GCP VM" run.
- [ ] **Deploy time.** Earlier deploys (#54, #55) ran out of time at 40 and 90 minutes. Check the
      VM build time if the next deploy times out.
- [ ] **Proxy headers.** Make sure nginx passes the visitor IP (`proxy_set_header X-Forwarded-For
      $proxy_add_x_forwarded_for;` or `X-Real-IP $remote_addr;`) so the per-visitor limit works.
- [ ] **AI keys on the server.** Create `/var/www/zoiko-rides/app/.env` (see "Turning on the AI
      layer"). Without it the chatbot still works, but only from approved answers and website quotes.
- [ ] **Groq paid tier.** The free tier allows only about 40–60 AI answers a day for the whole
      site (200,000 tokens per day). Without the Dev tier, the AI layer is effectively off for most
      of the day; Rykko still answers from the approved library and website quotes.
- [ ] **Rotate the Groq key** used in development (it was shared in chat) and put a fresh key on
      the server only.
- [ ] **Check after deploy:** open `https://zoikorides.com/api/rykko/chat`. It should return JSON
      with `"ai": true` (if enabled), and the Z button should appear at the bottom right of every page.
