# The Living Word, by The Kindred House

A Bible study app in plain JavaScript modules. No build step and no account needed to read.

## Run it
    npm start        # then open http://localhost:8080
    npm run validate # checks every reference, label, link and duplicate
    npm test         # parsing, retrieval, search, witness grouping, notes

It must be served over http, not opened as a file. Any static host works (Netlify, Vercel, GitHub Pages, Cloudflare Pages).

## Where things are
| Path | What it holds |
|---|---|
| `data/` | Bible text, cross-references, Hebrew and Greek, dictionary. Made by `tools/build_data.py`. Never edit by hand. |
| `content/` | Human research: studies, connections, shadows, timeline, commandments, doctrine examiner, library. |
| `js/core.js` | References, search, the five collections. No page code, so it can be tested. |
| `js/app.js`, `map.js`, `desk.js`, `store.js` | Pages, connection map, editorial desk, private notes. |
| `tools/validate.js`, `tests/` | Checks. Run both before publishing. |

## Add research
A study section is `[heading, evidence 1-7, references, commentary]`. The Witness of Scripture is built from a study's references, so a new study gets its five-collection view by itself. `thread` holds five lines, one per collection; use `''` where no passage falls.
A connection is one line in `content/shadows.js`: `source>target|relationship|evidence|study names|explanation`. It shows on both passages.
A theme is one line in `content/library.js`: `Title=references`.

Evidence: 1 Explicit Scripture, 2 Explicit Biblical Fulfillment, 3 Direct Quotation or Allusion, 4 Strong Biblical Parallel, 5 Thematic Connection, 6 Proposed Typology, 7 Open Investigation.

## Who may edit
On claude.ai the desk (`#desk`) saves to the page's database under these rules, enforced by the server: `drafts` and `revisions` are read and written by editors only; `published` is read by all and written by editors only. There is no password in the code. Elsewhere the desk keeps drafts in the browser and exports JSON; put any replacement database behind its own server-side sign-in.

## The Resource Library
`js/lib.js` is what readers see (`#gather`, `#resource-x`, `#collection-x`, `#reader-x`). `js/press.js` is the owner's desk (`#publish`). `js/files.js` reads PDFs, makes print files, ZIP archives and QR codes.
- Records: `library/` is read by all and written by editors. `libdrafts/` and `librev/` (earlier versions) are editors only. `libcount/` holds one running total per resource and no names. The server enforces these rules.
- Files: claude.ai asset storage, 32 MB each: PDF, PNG, JPG, WEBP, SVG, TXT, MD, CSV. It refuses Word, EPUB and ZIP. A draft's file has a long unguessable address, but the address itself is not locked.
- A scheduled item is in `library/` before its time and hidden by the page, so someone technical could find it early.
- To accept Word, EPUB and ZIP, to serve people who are not signed in, and to count every download, move to a host with its own file storage and sign-in. Replace `getFile`, `assets.upload` and the database calls, then set the web address in the desk's Settings.

## Sources and licences
- PDF reading: pdf.js, Mozilla, Apache 2.0 (`vendor/`). QR codes: qrcode-generator, Kazuhiko Arase, MIT.
- World English Bible: public domain. TehShrike/world-english-bible (ebible.org edition). "World English Bible" is a trademark of ebible.org.
- King James Version: public domain in the US. aruljohn/Bible-kjv.
- Berean Standard Bible: public domain since 30 April 2023. American Standard Version (1901) and Young's Literal Translation (1898): public domain. All three from scrollmapper/bible_databases, compared with second copies by `tools/compare_translations.py`.
- Cross-references: OpenBible.info, CC BY, copy dated 2024-11-04, through scrollmapper/bible_databases.
- TAHOT and TAGNT: STEPBible.org, Tyndale House Cambridge, CC BY 4.0. Changed: reduced to word, Strong's number and gloss; Greek limited to words in the Byzantine text.
- Strong's dictionaries: Open Scriptures, CC BY-SA.
- Fonts: Cormorant Garamond, EB Garamond, Inter (SIL Open Font License).

## The shadows story
`story` in `content/shadows.js` sets the order of the Types & Shadows page. Numbers are positions in `shadows`, so add new pairs at the end.

## Colors
Saved choice `auto` is the Kindred House green and ivory, which follows the device at night. `light` and `dark` are plain white and black with no green.

## The rule, enforced
Scripture explains Scripture. `npm run validate` fails if a study lacks witnesses from both testaments, if an article quotation differs from the Bible text, or if commentary appeals to what readers or scholars think. `python3 tools/audit_text.py` compares every verse with an independent copy.

## My Study and accounts
- `js/store.js` keeps personal data in localStorage (`tlw1`, quick copy) and IndexedDB (`tlw`). `merge()` joins two libraries without losing or doubling anything.
- `js/mystudy.js` holds the dashboard (`#mine`, `#my-*`), chains (`#chain-id`), gathering plans (`#plan-id`) and `#account`.
- `supabase/schema.sql` is written and tested in a local Postgres but not applied to any project. Sign-in screens, sync and account transfer are not built: they need the app on its own website and a live Supabase project to test against.

## Long studies in the blog
`content/sacrifice.js` (text, tables, themes) is shown by `js/longread.js`. Quotations are KJV and checked word for word by `npm run validate`. After changing the text, rebuild the PDF with `tools/print_study.py`, upload it, and update `pdf.id`.

## Website
`node tools/build_site.mjs` builds the public site into `public/`. Vercel runs it on every deploy (`vercel.json`). `site/site.js` connects the app to Supabase, `js/sync.js` saves My Study to a signed-in person's account, and `js/account.js` is the sign-in page. The database is in `supabase/schema.sql`. No secrets belong in this repository.
