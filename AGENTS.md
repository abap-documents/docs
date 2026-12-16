# AGENTS.md

The single source of truth for whoever changes this repository: what is where, the rules every
page follows, and the checks that decide what can be decided. [README.md](README.md) says what
the site is, [TODO.md](TODO.md) lists the tasks it is built by. Everything is in English, in
American spelling.

## Layout

| Path | Holds |
| --- | --- |
| `docs/` | The site: one folder per chapter, `docs/index.md` is the home page |
| `docs/.vitepress/config.mjs` | Title, nav, search - the default theme of VitePress |
| `docs/.vitepress/sidebar.mjs` | The sidebar; a page that is not listed there is not part of the site |
| `docs/.vitepress/theme/` | The default theme with one brand color, nothing else |
| `.github/upstream.json` | The pins: every library with its repository and a commit |
| `.github/workflows/` | `deploy.yml` publishes `main` on GitHub Pages, `check.yml` runs `npm run check` on every pull request |
| `scripts/` | The checks and generators; `scripts/lib/` what they share |
| `test/` | A test per check, with a page the check must refuse |
| `.deps/` | The libraries at their pins (`npm run deps`), ignored by git |

## Commands

```bash
npm ci
npm run deps          # check out the libraries at their pins under .deps/
npm run docs:dev      # the site with live reload
npm run docs:build    # the site into docs/.vitepress/dist
npm run check         # every check below - green before a change is merged
```

## Rules

1. **The site is written for people.** No prose aimed at an agent on a page; an agent reads
   `llms.txt`, which is generated.
2. **A page documents what exists** in the library at the pinned commit. What is planned is not
   described. A chapter for a library starts when the library has something to show.
3. **The source of a page is the library**: its public methods, their ABAP Doc, its tests, its
   `AGENTS.md`. Read the code before describing it; never describe a parameter from its name
   alone.
4. **Every fenced ABAP block that is a whole class or a whole method body compiles.** A fragment
   that cannot stand alone carries a marker comment above its fence that says why.
5. **Made-up data only** in examples: `ACME GmbH`, `Example AG`, the VAT id `DE123456789`. No
   real person, company or account.
6. **One sentence per idea, the important one first.** A page starts with what the reader can
   do after reading it, then shows the shortest example that works, then the details.
7. Every action in a workflow is pinned to a commit sha with the tag as a comment.
8. **Be exact about what is claimed.** The libraries are checked by lint and by unit tests
   transpiled to JavaScript, not on an SAP system; a file a validator accepts is valid for that
   validator; no page says that an invoice meets the law.
9. **Do not build what VitePress has.** The bar, the search, the sidebar, the outline and the
   home page are the default theme's.

## Checks

`npm run check` runs them all; each is a script under `scripts/` with a test under `test/`.

| Check | Decides |
| --- | --- |
| `test` | The sidebar against the pages (`scripts/check-sidebar.mjs`): every entry has its page, every page is in the sidebar, the text of an entry is the first heading of its page. Then the tests of all checks (`node --test`) |
| `check:examples` | Every fenced ABAP block (`scripts/check-examples.mjs`) that is a whole class, a whole interface or a method body is linted by abaplint against the libraries at their pins (Standard ABAP 7.50 syntax): it parses, and every class, method, parameter and type it names exists. A method body is wrapped into the method `run` of a class first. A block with `<!-- fragment: why -->` right above its fence is skipped |
| `check:api-names` | Every `zabaputil_*` name in the prose and the inline code of a page (`scripts/check-api-names.mjs`) - a class, an interface, `class=>member`, `class->member`, `interface~member`, `class=>interface~member` - exists in a library at its pin; a method has to be public |
| `docs:build` | `generate:llms` (`scripts/generate-llms.mjs`) writes `docs/public/llms.txt` - every page of the sidebar with one sentence - and a Markdown copy of every page into `docs/public/`, ignored by git; it refuses a page without a sentence. Then the site builds |
| `check:links` | Reads the built site (`scripts/check-links.mjs`): every internal link and image has a target, an anchor is the id of a heading on its page, and every link into a repository of the family (`blob`, `tree`, `raw`) points to a file or folder that exists at the pin. Other links outside the site are not fetched |

## Decisions

Where a task left a choice open, this is what was taken.

- **One sidebar for the whole site**, a collapsible group per chapter, kept in its own module
  so that the checks and generators read the same list the site shows.
- **The pins are the commit of each library's `main`** at the time a chapter is written; a
  chapter is written against the checkout under `.deps/`, never against a branch.
- **`npm test` is check 1.1 and the tests of the checks**: it runs the sidebar check on the
  site, then `node --test` over `test/*.test.mjs`, where every check is fed pages it must
  refuse. The home page (`layout: home`) is the one page without a sidebar entry.
- **Examples are linted with `@abaplint/core` in one process**: the libraries are parsed once,
  the examples of a page are added, checked and removed again, so two pages may use the same
  class name. The rules are `parser_error`, `check_syntax`, `unknown_types`,
  `implement_methods` and `method_implemented_twice`; standard classes of SAP are not checked
  (the error namespace is that of the customer, `Z`, `Y`, local names).
- **The marker of a fragment** is the HTML comment `<!-- fragment: why -->` on the line right
  above the fence; it does not show on the page.
- **A member named in prose may be any declaration of the class** - a public method, an
  attribute, a constant, a type; a method that is not public is refused, since a page is written
  for those who call the library.
- **A link into a library may name any branch or commit**; what is checked is that the path
  exists in the checkout at the pin. Links outside the family are not fetched - the check runs
  without network beyond the pins.
- **The sentence of a page in `llms.txt`** is the `description` of its front matter, or else the
  first sentence of its first paragraph - which rule 6 makes the sentence that says what the
  reader can do after reading the page.
