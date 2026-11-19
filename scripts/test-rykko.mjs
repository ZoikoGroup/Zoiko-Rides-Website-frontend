// Rykko quality checks: knowledge integrity, intent matching, safety, redaction.
// Run: npm run test:rykko   (no test framework needed; exits non-zero on failure)
import { createRequire } from "node:module";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const ts = require(path.join(root, "node_modules", "typescript"));

// Transpile lib/rykko/*.ts to CommonJS in a temp folder so plain Node can load it.
const out = fs.mkdtempSync(path.join(os.tmpdir(), "rykko-test-"));
for (const f of fs.readdirSync(path.join(root, "lib", "rykko"))) {
  if (!f.endsWith(".ts")) continue;
  const src = fs.readFileSync(path.join(root, "lib", "rykko", f), "utf8");
  const js = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
  }).outputText;
  fs.writeFileSync(path.join(out, f.replace(/\.ts$/, ".js")), js);
}
const load = (m) => require(path.join(out, `${m}.js`));
const { KNOWLEDGE, TOPICS } = load("knowledge");
const { resolve } = load("intents");
const { replyToText, suggestionsFor, multiPartAnswers, analyseParts } = load("conversation");
const { isSafetyRisk, redactSensitive } = load("safety");
const { RYKKO_SYSTEM_PROMPT } = load("ai-prompt");
const { DOC_KERNELS } = load("doc-kernels");
const { isConfident, extractSnippet, snippetSupports, pickSourcedPassage, specificTerms } = load("retrieval");
const { verifyAnswer } = load("verify");
process.chdir(root);
const { getSearcher, SOURCE_REGISTRY } = load("sources");

let passed = 0;
const failures = [];
function check(name, ok, detail = "") {
  if (ok) passed++;
  else failures.push(`${name}${detail ? ` — ${detail}` : ""}`);
}

// 1. Knowledge integrity --------------------------------------------------------
const ids = new Set();
const routeExists = (href) => {
  if (/^https?:\/\//.test(href)) return true;
  const clean = href.split(/[?#]/)[0].replace(/\/$/, "");
  return fs.existsSync(path.join(root, "app", ...clean.split("/").filter(Boolean), "page.tsx"));
};
for (const e of KNOWLEDGE) {
  check(`unique id ${e.id}`, !ids.has(e.id));
  ids.add(e.id);
  check(`answer length ${e.id}`, e.answer.length <= 320, `${e.answer.length} chars`);
  check(`no URL/phone in answer ${e.id}`, !/https?:|www\.|\+?\d[\d\s-]{8,}\d/.test(e.answer));
  check(`keywords ${e.id}`, e.keywords.length >= 4);
  // Detail points: 2–5 short items, no URLs, phone numbers or emails, not repeating the answer.
  if (e.details) {
    check(`details count ${e.id}`, e.details.length >= 2 && e.details.length <= 5, `${e.details.length}`);
    for (const d of e.details) {
      check(`detail length ${e.id}`, d.length <= 220, `${d.length}: ${d.slice(0, 40)}`);
      check(`detail clean ${e.id}`, !/https?:|www\.|@|\+?\d[\d\s-]{8,}\d/.test(d), d.slice(0, 60));
      check(`detail not a repeat ${e.id}`, !e.answer.includes(d), d.slice(0, 60));
    }
  }
  for (const l of e.links) check(`link ${e.id} -> ${l.href}`, routeExists(l.href));
}
for (const e of KNOWLEDGE)
  for (const f of e.followUps ?? []) check(`followUp ${e.id} -> ${f}`, ids.has(f));
for (const t of TOPICS) for (const id of t.entries) check(`topic ${t.id} -> ${id}`, ids.has(id));
for (const p of ["/", "/drive", "/business-pricing", "/fleet-operators", "/rider-safety", "/airport-rides", "/lost-item", "/payments", "/locations"])
  check(`page suggestions ${p}`, suggestionsFor(p).length === 4, `${suggestionsFor(p).length} found`);
for (const id of ids) check(`AI prompt includes ${id}`, RYKKO_SYSTEM_PROMPT.includes(`id="${id}"`));

// 2. Intent matching (golden set) ----------------------------------------------
const golden = {
  "how do i book a cab": "how-to-book",
  "boking a ryde": "how-to-book",
  "what ride types do you have": "ride-options",
  "can i schedule a ride for tomorrow": "scheduled-rides",
  "how is the fare calculated": "fares-and-quotes",
  "what payment methods": "payment-methods",
  "my card was declined": "payment-failed",
  "refund": "refunds",
  "cancel ride": "cancellations",
  "i left my phone in the car": "lost-item",
  "lost bag": "lost-item",
  "which cities are you in": "where-we-operate",
  "join waitlist": "waitlist",
  "download app": "download-app",
  "forgot password": "account-login",
  "wheelchair accessible": "accessibility",
  "become a driver": "become-driver",
  "driver requirements": "driver-requirements",
  "what documents do i need to drive": "driver-requirements",
  "how do i sign up as a driver": "become-driver",
  "do you have airport pickup": "airport-rides",
  "how do i get a receipt": "receipts",
  "can i pay with cash": "payment-methods",
  "what car do i need": "vehicle-requirements",
  "i dont have a car": "no-vehicle",
  "how much can drivers earn": "driver-earnings",
  "when do drivers get paid": "driver-payouts",
  "business account": "business-account",
  "fleet partner": "fleet-partnership",
  "contact customer care": "contact-support",
  "talk to a human": "contact-support",
  "share my trip": "trip-sharing",
  "is it safe": "safety-features",
  "privacy": "privacy-data",
  "cookies": "cookies",
};
for (const [q, want] of Object.entries(golden)) {
  const r = resolve(q);
  const got = r.kind === "answer" ? r.entry.id : r.kind === "clarify" ? r.entries.map((e) => e.id).join("|") : r.kind;
  check(`match "${q}"`, r.kind === "answer" && r.entry.id === want, `expected ${want}, got ${got}`);
}
for (const [q, kind] of Object.entries({
  hi: "greeting", thanks: "thanks", menu: "menu", asdfgh: "fallback",
  "what is the weather": "fallback", "where is my driver": "account",
}))
  check(`kind "${q}"`, resolve(q).kind === kind, `got ${resolve(q).kind}`);
check("account question keeps general answer", replyToText("i was charged twice").some((m) => m.entryId === "unknown-charge"));
// Multi-part questions: every part is answered, or the reply says which part has no confirmed answer.
{
  const laptop = "I left my laptop in the car yesterday and the driver is not answering, what should I do and will I be charged?";
  const ids = replyToText(laptop).map((m) => m.entryId).filter(Boolean);
  check("multi-part answers the follow-on fee part", ["lost-item", "lost-item-driver", "lost-item-fee"].every((id) => ids.includes(id)), ids.join(","));
  // A trailing "too" / "as well" must not drop a part (live testing, 2026-11-19).
  const too = multiPartAnswers("i left my bag in the cab and need a receipt too").map((e) => e.id);
  check("multi-part keeps a part ending in 'too'", too.includes("lost-item") && too.includes("receipts"), too.join(","));
  const dog = replyToText("how do I book a ride and can I bring my dog?");
  check("multi-part names the unanswered part", dog.some((m) => m.tone === "fallback" && /bring my dog/.test(m.text)), dog.map((m) => m.entryId ?? m.tone).join(","));
  check("multi-part filler is not reported as missed", analyseParts("I left my phone in the cab, what should I do").missed.length === 0);
  check("fully answered multi-part has no missed note", !replyToText("I lost my phone and I want a refund").some((m) => m.tone === "fallback"));
  check("no missed note when nothing was answered", analyseParts("is there wifi and can I bring my dog").missed.length === 0);
}

// 3. Safety gate -----------------------------------------------------------------
for (const q of [
  "i had an accident", "the driver was drunk", "a man followed me", "i feel unsafe", "driver has a knife", "emergency", "i was harassed",
  // Doc 02 safety wireframe example, and other word forms that must not slip through.
  "My driver is behaving dangerously.", "the driver is driving recklessly", "he is threatening me", "driver is very aggressive",
  "he won't let me out of the car", "the driver keeps harassing me", "driver is driving erratically",
  "the driver is driving too fast", "i don't feel safe right now", "i do not feel safe", "the driver ran a red light",
  "driver is on his phone while driving", "the driver is falling asleep",
])
  check(`safety catches "${q}"`, isSafetyRisk(q));
for (const q of ["is it safe", "how do i book", "help me book a ride", "safety features", "share my trip"])
  check(`safety ignores "${q}"`, !isSafetyRisk(q));
check("safety reply tone", replyToText("i had an accident")[0]?.tone === "safety");

// 4. Redaction -----------------------------------------------------------------
const red = (s) => redactSensitive(s);
check("redacts OTP", !red("my otp is 482913").text.includes("482913"));
check("redacts card", !red("card 4242 4242 4242 4242").text.includes("4242 4242"));
check("redacts password", !red("password: hunter2").text.includes("hunter2"));
check("keeps normal numbers", red("book for 2 people at 1030").redacted === false);

// 5. Sources & retrieval ----------------------------------------------------------
check("Doc 02 kernels extracted", DOC_KERNELS.length === 72, `${DOC_KERNELS.length}`);
// Approved document replies: general wording only, never a live-trip placeholder, no URLs or numbers.
{
  const { DOC_REPLIES } = load("doc-replies");
  check("document replies loaded", DOC_REPLIES.length >= 15, `${DOC_REPLIES.length}`);
  for (const r of DOC_REPLIES) {
    check(`reply ${r.id} has no server placeholder`, !/\[|\]/.test(r.answer), r.answer);
    check(`reply ${r.id} has no URL or phone`, !/https?:|www\.|\+?\d[\d\s-]{8,}\d/.test(r.answer));
    check(`reply ${r.id} id is unique`, DOC_REPLIES.filter((x) => x.id === r.id).length === 1);
  }
}
check("live data sources marked not connected", SOURCE_REGISTRY.filter((s) => s.status === "not-connected").length >= 5);
const { searcher, siteGeneratedAt } = getSearcher();
check("website index loaded", siteGeneratedAt !== "missing" && searcher.byId.size > 500, `${searcher.byId.size} passages`);
check("document replies are in the search index", ["R01", "R07", "R15"].every((id) => searcher.byId.has(id)));
check("registry lists the document replies", SOURCE_REGISTRY.some((s) => s.id === "doc-replies"));
// Questions the answer library does not cover must find the right source...
const sourced = {
  "promo code not working": "F021",
  "how do i delete my account": ["F061", "privacy-data"],
  "is there a waiting fee": "F036",
  "what if the driver cancels": ["cancellations", "F035"],
};
for (const [q, want] of Object.entries(sourced)) {
  const top = searcher.search(q, 1)[0];
  const ok = isConfident(top, q) && [].concat(want).includes(top.passage.id);
  check(`source for "${q}"`, ok, `got ${top?.passage.id}`);
}
// ...and off-topic or unanswerable questions must find nothing (no forced answer).
for (const q of ["what is the weather today", "tell me a joke", "who won the cricket match", "executive", "write me a poem"])
  check(`no source for "${q}"`, !isConfident(searcher.search(q, 1)[0], q), searcher.search(q, 1)[0]?.passage.id);
check("snippet relevance accepts answer", snippetSupports("Report an item you believe was left during a Zoiko Rides journey.", "how do i report a lost item left in ride"));
check("snippet relevance rejects off-point", !snippetSupports("No essential flashing or pulsing to trigger or notice it.", "what does minimum disclosure mean"));
check("snippet is verbatim", (() => {
  const p = searcher.search("lost item report", 1)[0].passage;
  return p.text.includes(extractSnippet(p.text, "lost item report").replace(/…$/, ""));
})());

// 5b. Precision: questions Rykko cannot truly answer must NOT get an answer --------
// (no approved answer, no quoted source). Each one ends in the honest "I don't know".
const mustNotAnswer = [
  "can i bring my dog", "do you have bike taxis", "what is the price per km",
  "what are your office hours", "who founded zoiko", "is there a student discount", "can i book a bus",
  "do you deliver food", "how many drivers do you have", "can i smoke in the car", "do drivers speak spanish",
  "are rides cheaper at night", "can i pay with bitcoin", "how old is the company", "do you have electric cars",
  "can i request a female driver", "what is the weather today", "who is the ceo", "tell me a joke", "what is 2+2",
  "can i book a flight", "how much does a driver earn per hour",
  "how many days does a refund take", "can my kid ride alone", "is there wifi in the car", "can i get a job in the office",
];
for (const q of mustNotAnswer) {
  const r = resolve(q);
  const picked = r.kind === "fallback" ? pickSourcedPassage(searcher, q) : null;
  check(`does not answer "${q}"`, r.kind === "fallback" && !picked, r.kind === "answer" ? `answered ${r.entry.id}` : picked ? `quoted ${picked.passage.id}` : r.kind);
}
// ...while questions the sources do answer still get a sourced answer.
check("coverage questions get the honest coverage answer", ["is zoiko available in mumbai", "do you operate in london", "are you in new york"].every((q) => resolve(q).kind === "answer" && resolve(q).entry.id === "where-we-operate"));
// City answers come from the Locations page list (lib/rykko/cities.ts), never a guess.
{
  const city = (q) => replyToText(q)[0];
  for (const q of ["which areas does zoiko rides work in", "which cities do you operate in", "where does zoiko operate"]) {
    const m = city(q);
    check(`"${q}" lists the active cities`, m.entryId === "where-we-operate" && /Bengaluru/.test(m.text) && /Nagpur/.test(m.text) && /Lucknow/.test(m.text), m.entryId ?? m.text);
  }
  for (const q of ["is zoiko available in mumbai", "do you operate in bangalore", "is zoiko rides in pune", "are you in delhi"]) {
    const m = city(q);
    check(`"${q}" says the city is active`, m.entryId === "where-we-operate" && /^Yes\./.test(m.text), m.text);
  }
  for (const q of ["are you in kolkata", "is zoiko available in jaipur"]) {
    const m = city(q);
    check(`"${q}" says coming soon`, m.entryId === "where-we-operate" && /^Not yet\./.test(m.text) && /coming soon/.test(m.text), m.text);
  }
  const m = city("do you operate in london");
  check("an unlisted city gets the general list, not a yes", m.entryId === "where-we-operate" && !/^Yes/.test(m.text), m.text);
}
for (const q of ["what is capability matching", "promo code not working", "what if the driver cancels", "can i add an accessibility requirement before booking"]) {
  const r = resolve(q);
  check(`answers "${q}"`, r.kind === "answer" || Boolean(pickSourcedPassage(searcher, q)), r.kind);
}
check("honest answer: rent a car", resolve("can i rent a car").kind === "answer" && resolve("can i rent a car").entry.answer.includes("doesn't rent"));

// 5c. Conversation set: 1,400 real-world questions across every topic --------------
// (scripts/rykko-eval-cases.json: [question, ...acceptable results]). Runs the same pipeline as the
// server without AI: safety → approved answers → website/Doc 02 quote → honest fallback.
{
  const cases = JSON.parse(fs.readFileSync(path.join(root, "scripts", "rykko-eval-cases.json"), "utf8"));
  const run = (q) => {
    if (isSafetyRisk(q)) return "safety";
    const r = resolve(q);
    if (r.kind === "answer") return r.entry.id;
    if (r.kind === "clarify") return "clarify:" + r.entries.map((e) => e.id).join("|");
    if (r.kind === "account") return "account" + (r.entry ? ":" + r.entry.id : "");
    if (r.kind !== "fallback") return r.kind;
    // A question in several parts is answered part by part in the chat (replyToText).
    const parts = multiPartAnswers(q);
    if (parts.length > 0) return "multi:" + parts.map((e) => e.id).join("|");
    const p = pickSourcedPassage(searcher, q);
    return p ? `source:${p.passage.id}` : "fallback";
  };
  for (const [q, ...ok] of cases) {
    const got = run(q);
    const good = ok.some(
      (e) =>
        got === e ||
        got === `source:${e}` ||
        got === `account:${e}` ||
        (got.startsWith("multi:") && got.slice(6).split("|").includes(e)) ||
        (e.startsWith("clarify:") && got.startsWith("clarify:") && got.includes(e.slice(8))) ||
        (e === "account" && (got === "account" || got.startsWith("account:"))),
    );
    check(`conversation "${q}"`, good, `expected ${ok.join(" | ")}, got ${got}`);
  }
}

// 5d. Multi-part questions: each part with a confirmed answer is answered ----------
for (const [q, want] of [
  ["can i schedule a ride to the airport and pay with a card", ["scheduled-rides", "payment-methods"]],
  ["i lost my phone and i want a refund", ["lost-item", "refunds"]],
  ["how do i book a ride and how do i get a refund", ["how-to-book", "refunds"]],
  ["can i bring my dog and is there wifi", []],
]) {
  const got = replyToText(q).map((m) => m.entryId).filter(Boolean);
  check(`multi-part "${q}"`, JSON.stringify(got) === JSON.stringify(want), `got ${got.join(",") || "fallback"}`);
}

// 5d2. Type-ahead suggestions (lib/rykko/suggest.ts) ---------------------------------
{
  const { suggestQuestions } = load("suggest");
  const ids = (q) => suggestQuestions(q).map((e) => e.id);
  check("suggest: refund first for 'refund'", ids("refund")[0] === "refunds", ids("refund").join(","));
  check("suggest: airport answers first for 'airport'", ids("airport")[0] === "airport-rides", ids("airport").join(","));
  check("suggest: half-typed word works ('how do i bo')", ids("how do i bo").includes("how-to-book"), ids("how do i bo").join(","));
  check("suggest: at most 3", ["help", "driver", "pay", "ride"].every((q) => suggestQuestions(q).length <= 3));
  check("suggest: nothing for very short input", ids("re").length === 0);
  check("suggest: nothing for gibberish", ids("xyzqw").length === 0);
  // Emergencies must be sent and get safety help, never be steered to a topic.
  for (const q of ["the driver is drunk", "i feel unsafe", "help me please", "driver touching me"]) {
    check(`suggest: nothing for emergency "${q}"`, ids(q).length === 0, ids(q).join(","));
  }
  check("suggest: nothing for pets (no pet policy)", ids("can i bring my dog").length === 0, ids("can i bring my dog").join(","));
}

// 5e. Live URL store ---------------------------------------------------------------
{
  const { htmlToChunks } = load("html-text");
  const { isAllowedUrl } = load("live");
  const { createSearcher } = load("retrieval");
  const html = `<html><head><title>Lost &amp; Found Policy | Zoiko Help</title><script>var x=1</script></head><body>
    <nav>Home About Careers</nav><main>
      <h1>Lost &amp; Found Policy</h1>
      <h2>Umbrellas left in vehicles</h2>
      <p>Umbrellas found in vehicles are kept by the driver hub for 14 days and can be collected with your trip reference.</p>
      <p>Sample content for design preview only.</p>
      <h2>Contacting us</h2><p>Use the Lost Item page and include your trip reference so the team can match your item quickly.</p>
    </main><footer>© Zoiko</footer></body></html>`;
  const chunks = htmlToChunks(html);
  check("live: html → passages", chunks.length === 2 && chunks[0].heading === "Umbrellas left in vehicles", JSON.stringify(chunks.map((c) => c.heading)));
  check("live: title decoded", chunks[0]?.title === "Lost & Found Policy | Zoiko Help");
  check("live: scripts/nav/footer/placeholder dropped", !JSON.stringify(chunks).match(/var x|Careers|© Zoiko|design preview/));
  check("live: https allowed", isAllowedUrl("https://help.zoikorides.com/article/1"));
  for (const bad of ["http://localhost:3000/x", "http://127.0.0.1/a", "http://10.0.0.5/a", "http://192.168.1.2/", "file:///etc/passwd", "ftp://x.com/a", "not a url"])
    check(`live: blocked ${bad}`, !isAllowedUrl(bad));
  // End to end: a live page answers a question it covers, quoted word for word with its URL.
  const live = chunks.map((c, i) => ({ id: `lt_${i}`, kind: "page", title: "Lost & Found Policy", heading: c.heading, text: c.text, href: "https://help.example.org/lost" }));
  // Realistic: the live page joins the full index (website + approved answers + Doc 02).
  const s = createSearcher([...searcher.byId.values(), ...live]);
  const hit = pickSourcedPassage(s, "umbrellas left in vehicles");
  check("live: page answers its question", hit?.passage.href === "https://help.example.org/lost" && hit.text.includes("14 days"), hit?.text);
  check("live: unrelated question not answered", !pickSourcedPassage(s, "can i bring my dog"));
}

// 6. Hallucination verifier -----------------------------------------------------
const src = { a: "Cancellation rules and any refund eligibility depend on the ride product and the booking terms shown when you book.", b: "Where tips are enabled, 100% of tips go to the driver." };
const text = (id) => src[id];
check("verifier accepts exact quote", verifyAnswer("Cancellation rules depend on the ride product.", [{ source_id: "a", quote: "depend on the ride product and the booking terms" }], text).ok);
check("verifier accepts curly quotes/spacing", verifyAnswer("Tips go to drivers.", [{ source_id: "b", quote: "100%  of tips go to the driver" }], text).ok);
check("verifier rejects invented quote", !verifyAnswer("You get a full refund.", [{ source_id: "a", quote: "you always get a full refund" }], text).ok);
check("verifier rejects unknown source", !verifyAnswer("Refunds are instant.", [{ source_id: "zzz", quote: "refunds are instant for everyone" }], text).ok);
check("verifier rejects no evidence", !verifyAnswer("Rides cost $5.", [], text).ok);
{
  // Promises about money need a source that makes the same promise (live finding 2026-11-17).
  const fee = { f: "We can't promise a specific recovery, return time, or fee. Report the item on the Lost Item page so support can route it." };
  const src = (id) => fee[id];
  const ev = [{ source_id: "f", quote: "We can't promise a specific recovery, return time, or fee" }];
  check("verifier rejects invented no-charge promise", !verifyAnswer("Report the item on the Lost Item page, so you won’t be automatically charged for reporting the item.", ev, src).ok);
  check("verifier rejects invented free promise", !verifyAnswer("Report the item on the Lost Item page; recovery is free.", ev, src).ok);
  check("verifier keeps honest no-promise answer", verifyAnswer("Zoiko Rides can't promise a specific recovery, return time or fee. Report the item on the Lost Item page.", ev, src).ok);
}
check("verifier rejects invented number", !verifyAnswer("Refunds take 5 days.", [{ source_id: "a", quote: "depend on the ride product and the booking terms" }], text).ok);
check("verifier allows sourced number", verifyAnswer("Drivers keep 100% of tips.", [{ source_id: "b", quote: "100% of tips go to the driver" }], text).ok);
check("verifier rejects unsupported sentence next to a valid quote", !verifyAnswer("Cancellation rules depend on the ride product. Premium members always get instant compensation vouchers.", [{ source_id: "a", quote: "depend on the ride product and the booking terms" }], text).ok);
check("verifier rejects unsupported yes", !verifyAnswer("Yes, drivers keep 100% of tips.", [{ source_id: "b", quote: "100% of tips go to the driver" }], text).ok);
{
  const svc = { s: "Add wheelchair access, service animal or other assistance requirements before you confirm the ride." };
  const svcText = (id) => svc[id];
  check("verifier rejects answer whose sources never mention the specific subject (dog)", !verifyAnswer("You can add a service animal requirement before you confirm the ride.", [{ source_id: "s", quote: "service animal or other assistance requirements" }], svcText, ["dog"]).ok);
  check("verifier accepts when subject is in sources", verifyAnswer("You can add a service animal requirement before you confirm the ride.", [{ source_id: "s", quote: "service animal or other assistance requirements" }], svcText, ["wheelchair"]).ok);
  check("specific terms found for dog/london", ["dog", "london"].every((w) => specificTerms(searcher, `can i bring my ${w}`).includes(w)));
  // A city Zoiko lists only says where the visitor is ("my office in Pune"); it isn't the subject.
  check("listed city is not a specific term", !specificTerms(searcher, "how do i book a ride from my office in pune").includes("pune"));
  {
    const lost = { l: "Report it on the Lost Item page: choose the ride if you can, briefly describe the item and submit." };
    const ans = "Report it on the Lost Item page, describe the item briefly and submit.";
    const ev = [{ source_id: "l", quote: "choose the ride if you can, briefly describe the item" }];
    check("subject alias: laptop accepted via answer keywords", verifyAnswer(ans, ev, (id) => lost[id], ["laptop"], () => "laptop phone wallet").ok);
    check(
      "sentence check accepts alias word",
      verifyAnswer("Report the laptop on the Lost Item page and briefly describe the item.", ev, (id) => lost[id], ["laptop"], () => "laptop phone wallet").ok,
    );
    check("subject alias: dog still rejected", !verifyAnswer(ans, ev, (id) => lost[id], ["dog"], () => "laptop phone wallet").ok);
  }
  check("comparison words are not specific", !specificTerms(searcher, "difference between comfort and xl").includes("difference"));
  check("time words are not specific", !specificTerms(searcher, "airport pickup tomorrow morning").some((t) => ["tomorrow", "morn"].includes(t)));
  // Found in live AI testing: "put me on the waitlist" was rejected because "put" counted as the subject.
  check("plain verbs are not specific", !specificTerms(searcher, "put me on the waitlist").includes("put"));
  // Found in live testing: "how can i hail a ride" was answered with a general industry blog sentence.
  check("blog articles are never quoted as answers", !pickSourcedPassage(searcher, "how can i hail a ride")?.passage.href?.startsWith("/blog"));
}
check("verifier rejects invented email", !verifyAnswer("Email help@zoiko.com.", [{ source_id: "a", quote: "depend on the ride product and the booking terms" }], text).ok);
// Found in live AI testing (2026-11-17).
{
  const { fixBrand } = load("verify");
  check("brand fix: Zozo Rides", fixBrand("Submit the report and Zozo Rides support will help.") === "Submit the report and Zoiko Rides support will help.");
  check("brand fix: Zoho alone", fixBrand("Zoho staff never ask for codes.") === "Zoiko staff never ask for codes.");
  check("brand fix leaves real words", fixBrand("Zone rules apply. Zoiko Rides is live.") === "Zone rules apply. Zoiko Rides is live.");
  const st = (q) => specificTerms(searcher, q);
  check("subject check ignores ordinary words", !["easiest", "elderli", "dad", "had", "touch", "20"].some((w) => st("whats the easiest way my elderly dad had to get in touch after 20 minutes").includes(w)), st("whats the easiest way my elderly dad had to get in touch after 20 minutes").join(","));
  check("subject check still keeps real subjects", st("can i bring my dog to bhopal").includes("dog") && st("can i bring my dog to bhopal").includes("bhopal"));
}

// Report -------------------------------------------------------------------------
fs.rmSync(out, { recursive: true, force: true });
console.log(`Rykko checks: ${passed} passed, ${failures.length} failed (${KNOWLEDGE.length} knowledge entries).`);
if (failures.length) {
  for (const f of failures) console.log(`  ✗ ${f}`);
  process.exit(1);
}
