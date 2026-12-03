# BlackCurrant UI

Canonical source: [BlackCurrant UI](https://github.com/T-REX-XP/blackcurrant-ui/tree/main/src/components).
Shared semantic light/dark tokens, Svelte controls, grid/pipeline, page header,
navigation and Jinja portal adapters. Application code owns data fetching and authorization.

`tag_picker` is the server-rendered multiple-policy control: removable tags,
local search, keyboard navigation and a native checkbox fallback. Include
`tag-picker.js` in the consumer's CSP-hashed progressive-enhancement script.
An optional base-field reference excludes the selected base from additions.
The control preserves native form names and does not save policy changes itself.

`AccountMenu.svelte` reuses BBID's account-menu CSS contract: neutral initial avatar,
Account trigger, compact identity/role heading, icon rows and a separate sign-out row.
Pass the service's authorized account/dashboard links and logout handler; optional
children retain service-specific actions. Escape restores focus and outside clicks
or leaving the menu close it. BBID's existing HTML uses the same classes and styles.

Use the [versioned release packages](https://github.com/T-REX-XP/blackcurrant-ui/releases). Consumers that vendor the package verify its digest manifest before building.

Currant Link 1.1 adopts the approved flat identity and violet/lilac light and dark tokens. Appearance uses a sun/moon toggle inside the expanded left menu. Language controls list only supported English; adding translations belongs in each app localization layer. Positive status remains semantic green. The BBID portal uses the CSP-hashed progressive adapter.

Release 1.2.1 applies the Currant Link portal adapter: violet actions, neutral
light/dark surfaces, localized sidebar preferences and responsive drawer controls.
The existing language form and authorization remain application-owned.

Release 1.3.0 standardizes editor fields, file inputs, keyboard focus, data
numerals and compact grid actions. Page headings carry the hierarchy without
repeating navigation labels. App World now consumes the same violet release.

Release 1.12 uses neutral light and dark surfaces with a green accent, plus primary segmented and secondary inline tabs.

## Storybook reference patterns

Use `BrandLockup` and `brand_lockup` for an application icon, title and subtitle. The Jinja version uses `brand-lockup.css`. Compose `NavSection` and `NavItem` inside the existing workspace. `AuthPanel`, `SignInForm` and `IdentitySignIn` cover email and provider sign-in with app-supplied handlers or links.

Use `TextField`, `Select` and `MultiSelectField` inside native forms. Multiselect preserves BBID's checkbox naming convention, `name.optionId=1`. The app owns validation messages and saves. `RecordImage` provides catalog artwork with a fallback. `GridToolbar` accepts a `translate` callback for its search controls.

`ModalDialog` composes `Dialog` for confirmations, alerts and prompts. Use `NotificationPanel` for inbox state and `ToastStack` for transient feedback. Import their data types from `@blackcurrant/ui/feedback`. The app owns notification fetching, read status and actions.

See the [component catalog](https://github.com/T-REX-XP/blackcurrant-ui/blob/main/docs/components.md) for the corresponding Storybook links.

## Dialogs

Use `Dialog.svelte` in Svelte apps and `dialog_header` and `dialog_footer` from
`components.html` in server-rendered apps. Both use the same `dialog.css`,
`dialog.js`, native dialog behavior, and close icon. Import the package's
tokens and button styles through the app's existing design-system entrypoint.

| Need | Svelte | Server-rendered |
| --- | --- | --- |
| Accessible title | Pass `title` and localized `closeLabel` | Use `aria-labelledby` with the ID passed to `dialog_header` |
| Optional description | Pass `descriptionId` | Set `aria-describedby` to the body description ID |
| Open and close | Bind `open` | Use `showModal()`; use a fallback link for server routes |
| Body and actions | Pass `children` and `actions` snippets | Use `.portal-dialog-content` and the `dialog_footer` caller |
| Dismiss | Supply `data-dialog-dismiss` on the secondary action | Supply `data-dialog-dismiss` on the secondary action |
| Async save | Set `busy` and disable applicable action buttons | Set `aria-busy="true"` during save and disable applicable controls |

Use the shared Button for Svelte actions. A secondary action comes before the
primary action. Use the danger treatment for destructive actions and focus a
safe control initially. Keep forms semantic and use an explicit
`form` association when the submit button sits outside its form.

The native modal keeps background content inert and handles Tab and Escape.
Use `initialFocus` in Svelte or `autofocus` in server-rendered markup to focus where the task starts. Verify focus returns to the opener. Use a ghost close button and keep its full touch target.
Keep validation, submit and error recovery in the app. For a server-rendered
dialog, include `dialog.css` in the page stylesheet and `dialog.js` in the
existing CSP-approved bundle. The Svelte adapter imports them itself.

For a confirmation with copyable details, mark the visible text with
`data-confirm-copy-source` and render the shared `dialog_copy_button` macro
with localized feedback. Clipboard behavior and its manual fallback live in
`dialog.js`. Keep credentials and hidden form values out of the copy source.

## Grid record links

- Put the human-readable record identifier in the first data column, after any selection checkbox. Use `record_link` in portal templates or `linkHref` in Svelte. Give a multiline identifier one link for the whole cell.
- Use `onOpenRecord` when the identifier opens an in-page editor or detail view. Link related records by their stable identifiers when the viewer can access their destinations.
- Keep row commands in the shared icon action group with accessible labels. Show state such as the default tier in its own column.

`DataGrid` reserves an aligned Actions track for all-icon action groups. Use the optional `empty` and `noResults` snippets for app-owned illustrations and recovery actions. Use `Button variant="ai"` with a visible task label and optional `GridActionIcon name="sparkles"` for assisted actions.

Use DataGrid's optional `loadingCell` snippet to match custom cells. Use `EmptyState`'s `illustration` snippet with trusted decorative artwork. Skeleton shapes share theme tokens and respect reduced motion.
