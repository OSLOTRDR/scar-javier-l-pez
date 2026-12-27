<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Use @lovable.dev/vite-tanstack-config for Vite configuration; it pins the server and client output to Lovable's deployable dist layout.
- Serve the app and RPCs at the domain root; retain the old portfolio URL as a redirect and normalize legacy RPCs without losing bodies or security headers. Static hosting cannot run contact server functions.
- Keep the personal website as one page with anchor sections in src/routes/index.tsx; the owner explicitly requests a single-page portfolio.
- Keep contact configuration and shared input validation in src/lib/contact.ts so real contact details can be added without changing layout.
- Persist contact enquiries through src/lib/contact.functions.ts before owner notification; public visitors must never read contact_submissions.
- Use semantic color and typography tokens from src/styles.css for the editorial visual system.
