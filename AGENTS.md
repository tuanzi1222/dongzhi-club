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

- Money, roles, orders, groups and notifications change only through server functions in `src/lib/*.functions.ts` using the service-role client after an explicit caller check; RLS gives the browser read access plus chat messages, own profile and staff catalog edits. Why: clients must never be able to grant themselves balance, roles or order state.
- Staff checks call `is_staff`/`has_role` through the caller's own client (`context.supabase.rpc`), never the admin client. Why: the admin client bypasses RLS and would always pass.
- Storage buckets are private (workspace blocks public buckets): store object paths in tables and render them through `useMediaUrl` signed links. Why: public URLs do not exist here.
- Server-function id inputs use `z.guid()`, not `z.string().uuid()`. Why: seeded ids are not RFC-versioned UUIDs and zod 4 rejects them.
- Payment-proof acceptance rules live in `src/lib/payment-rules.ts` with tests in `src/test/`. Why: one place decides what counts as paid.
- UI is mobile-only: every page is wrapped in `Screen` (max-w-md) and uses tokens from `src/styles.css`.
- Temporary (guest) users are identified only by the httpOnly cookie checked in `src/lib/guest.server.ts`; `/guest` pages read and write solely through `src/lib/guest.functions.ts`, which reuse the shared order steps in `src/lib/orders.server.ts`. Why: guests have no database identity, so RLS and live updates cannot serve them.
- Replaceable icons are slots listed in `src/lib/icon-slots.ts`, stored as paths under the `icons` app setting and read everywhere through `useIcons()` (public `publicIcons` server function). Why: guests cannot sign private files, so one server-signed source serves members and guests alike.
- Club tabs and their owner-only flags live in `src/lib/club-permissions.ts`; server functions behind an owner-only tab check `has_role(..., 'owner')`, the rest `is_staff`. Why: the UI list and the server checks must agree on what staff may do.
- Private applicant details (contact, screenshots) go in `player_applications`, never `player_profiles`. Why: approved player profiles are readable by every member.
- Settings members may read are the keys named in the `app_settings read` policy (home, payment, icons); anything staff-only goes under another key such as `finance`. Why: members read the payment row to pay, so it must hold nothing private.
- Catalog prices (services, addons, gifts, new rows included) and the `finance` and `payment` settings are owner-only, enforced in the database (`guard_price_owner_only` trigger, `app_settings` write policies), with the club UI only mirroring it. Why: staff write these tables straight from the browser, so a UI-only limit would let them discount their own orders or credit themselves.
- Files in the `media` bucket are readable only by their uploader, staff, or when `public.media_readable` finds a row the caller may see pointing at the path; a new table column that stores a media path must be added to that function. Why: the path alone used to let any member download chat photos and applicant screenshots.
- Staff-side reads of orders, payment proofs and complaints are owner-only in RLS (`has_role(auth.uid(), 'owner')`), and `has_role` answers for other users only when the caller is staff.
- Staff actions on a member account (`reviewPlayer`, game approval, balance, sponsor cards) go through `canManageMember`, which refuses the caller's own account unless they are the owner.
- A staff member's menu access comes from their position (`positions.tabs`, linked by `user_roles.position_id`): the database function `staff_can(tab)` decides it, RLS writes on catalog tables and `app_settings` (`can_write_setting`) call it, and server functions ask it through the caller's client; tab ids are the ones in `club-permissions.ts`. Why: the UI list, the server checks and direct browser writes must agree.
- Deposit, concurrent-order limit and level rules are pure functions in `src/lib/play-rules.ts` and `src/lib/vip.ts`; saved settings are always read through their parse/normalize functions. Why: staff save these settings straight from the browser, so readers must not trust their shape.
- Bans live in `account_bans`; server functions that order, take orders, gift or grant call `isBanned`, and the messages insert policy checks it. Why: a UI-only block would not stop a banned account.
- A stored media path is only trusted when it sits in its row owner's own folder (`<user_id>/…`): `profiles` has a check constraint, the messages insert policy checks image paths, and `media_readable` repeats the test. Why: a member could otherwise point their avatar or a chat image at someone else's private file and have it opened for them.
- Player income counts only after report approval: `reviewReport` checks the caller's `staff_can('reports')` and `canManageMember`; `approve_order_report` atomically locks the order, approves the report and credits income, while refunds reverse it. `listReports` returns only review-required order fields after the same menu check; full order RLS stays owner-only. Why: staff may review others' reports without self-credit, partial payouts or broader order access.
- The three ends share one look through `src/components/app/ui.tsx` (`Screen hero`, `Card` glass, `IconTile`, `KittenBanner`, `BottomNav`); player-end screens live in `src/components/play/`, club home in `src/components/club/home.tsx`.
