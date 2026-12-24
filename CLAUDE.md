# Xitoss website — instructions for Claude

Read before any work:

1. docs/WEBSITE_SPEC.md — pages, content, data model (source of truth)
2. docs/DESIGN.md — visual rules and tokens
3. docs/DEVELOPMENT_GUIDE.md — Git workflow and build plan
4. docs/DATA_REFERENCE.md — every JSON file's fields (keep it in step with src/content.config.ts)

Hard rules:

- The production branch is `master` (not `main`). Never commit, push or merge to `master`. Never force-push.
- Always work on a branch from `development` named per the guide (feature/, content/, fix/, docs/, chore/).
- Run `git branch --show-current` before committing.
- Business content lives only in src/data/*.json; never hard-code it.
- Never invent facts for release. In development the owner wants every section filled: invented data is allowed only with `"sample": true` on the entry (the production build fails on it; `npm run check:release` lists them).
- `npm run check` and `npm run build` must pass locally before merging into development. No CI runs on `development` or feature branches (owner's choice, to avoid cost); GitHub Actions runs only on the release PR into `master`. Don't add workflows or Cloudflare preview builds for other branches.
- Deployment is automatic (Cloudflare builds `master`). Never run `wrangler deploy` by hand, and never change DNS.
- The owner opens and merges pull requests on GitHub (the `gh` CLI is not used). Push the branch and say which PR to open.
