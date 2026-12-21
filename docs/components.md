# Components

Components, tokens, and adapters are in [src/components](../src/components). Storybook examples live in [stories](../stories). See the [BBID and App World component guide](app-extractions.md) for additional controls and examples.

| Need | Use |
| --- | --- |
| App shell and page layout | `AdminWorkspace`, `SideNav`, `PageHeader`, `Footer` |
| Actions and input | `Button`, `Select`, `SearchField`, `SegmentedControl`, `LanguageSelect` |
| Confirmation and feedback | `Dialog`, `EmptyState`, `Skeleton`, `Stat`, `BetaTag` |
| Tabular records | `DataGrid`, `GridActionIcon`, `data-grid` pipeline |
| Account and session controls | `AccountMenu`, `IdentitySignIn`, `SignInControl`, `ThemeToggle` |
| Visual and navigation details | `NewTabIcon`, `theme`, `theme-bootstrap.js` |
| Server-rendered portals | Jinja macros in `brand.html`, `components.html`, and `preferences.html` |

Import `tokens.css` and `components.css` before using components. Admin shells also use `admin.css`. The package [component notes](../src/components/README.md) detail the Svelte and server-rendered contracts. Use accessible names for icon-only buttons. Apply authorization in the consumer before passing row actions to a grid.

## Interactive references

| Pattern | Components | Storybook |
| --- | --- | --- |
| Buttons and row actions | `Button`, `GridActionIcon` | [Labeled icons, icon-only actions and inline links](https://t-rex-xp.github.io/blackcurrant-ui/?path=/story/controls-button-patterns--with-icons) |
| Form fields | `TextField`, `PasswordInput`, `Select`, `MultiSelectField`, `ToggleField` | [Text fields, dropdowns and multiselect](https://t-rex-xp.github.io/blackcurrant-ui/?path=/story/controls-form-fields--text-dropdown-and-multiselect) |
| Release inventory | `DataGrid`, `GridToolbar`, `RecordImage`, `RecordLink`, `StatusBadge` | [Search, selection, paging and row actions](https://t-rex-xp.github.io/blackcurrant-ui/?path=/story/data-release-inventory--with-actions-and-images) |
| Dialogs | `Dialog`, `ModalDialog` | [Destructive confirmation, alert and prompt](https://t-rex-xp.github.io/blackcurrant-ui/?path=/story/feedback-dialogs--destructive-confirmation) |
| Notifications | `NotificationPanel`, `Toast`, `ToastStack` | [Inbox, loading, retry and dismissible toasts](https://t-rex-xp.github.io/blackcurrant-ui/?path=/story/feedback-notifications--inbox) |
| Brand and sign-in | `BrandLockup`, `IdentityMark`, `AuthPanel`, `SignInForm`, `IdentitySignIn` | [Email and password](https://t-rex-xp.github.io/blackcurrant-ui/?path=/story/reference-implementations-account-sign-in--email-and-password) · [Logo, title and subtitle](https://t-rex-xp.github.io/blackcurrant-ui/?path=/story/identity-brand-lockup--logo-title-subtitle) |
| Sectioned side navigation | `AdminWorkspace`, `SideNav`, `NavSection`, `NavItem` | [Collapsible sections and mobile drawer](https://t-rex-xp.github.io/blackcurrant-ui/?path=/story/reference-implementations-sectioned-side-navigation--desktop) |

## Admin workspace reference

Open the [App World admin workspace](https://t-rex-xp.github.io/blackcurrant-ui/?path=/story/reference-implementations-admin-workspace--desktop) for the full page. Use its compact header, branded searchable rail, grouped navigation, bottom account menu, and notifications as the starting point. The Batch upload example shows a task layout with a category field and native file and folder selection. The Listings example embeds the shared release grid in the same shell.

Use the `AdminWorkspace` `brand`, `search`, and `account` inputs for the reference portal. The component owns the rail geometry, logo expansion, expanded collapse control, compact search, and account-menu placement. Apps supply the brand, navigation destinations, search state, and account content. Use `DataGrid` and its shared `GridToolbar`; supply row actions and a `disabledReason` for unavailable operations. Preserve semantic tokens and avoid application-specific styling of shared controls.

Use synthetic rows and local file names in examples. Upload adapters, API calls, permissions, and persistence belong to the application. Check the reference in Docs and Canvas, with the desktop rail expanded and collapsed, the phone drawer open and closed, and the light and dark palettes. Compare the composition with the consuming app's current portal before changing the reference.

### Grids, forms, and AI actions

Use the [Listings reference](https://t-rex-xp.github.io/blackcurrant-ui/?path=/story/reference-implementations-admin-workspace--listings) for toolbars, search, paging, selectable rows, image fallbacks, loading and illustrated empty states. Use icon-only row actions with accessible labels. The shared grid reserves the final track for them and aligns the group with the Actions header. Narrow layouts label each row field and keep the action group together when it fits.

Use [Application settings](https://t-rex-xp.github.io/blackcurrant-ui/?path=/story/reference-implementations-admin-workspace--settings-form) for sectioned editors and a separate form action bar. The AI button uses `Button variant="ai"` with the `sparkles` icon and a visible task label. The fixture applies a local sample suggestion. The application owns the AI request and review flow.

### Dashboard and design foundations

Use [Dashboard](https://t-rex-xp.github.io/blackcurrant-ui/?path=/story/reference-implementations-admin-workspace--dashboard) for an illustrated header, task tiles, and tabbed detail. Use `PageLayout` with `dashboard`, `grid`, or `form` to compose each page inside the workspace. Each tile has a single destination or action.

Use [Theme, type and icons](https://t-rex-xp.github.io/blackcurrant-ui/?path=/story/foundations-theme-type-and-icons--light) to see a light and dark palette applied through `ThemeProvider`. Put the provider at the workspace root. Set semantic colors and the font there. Use the display, title, subtitle, body, and caption classes independently of heading semantics. Use shared icons at 16 px for dense controls and 20 or 24 px when the layout needs more emphasis. Label the enclosing button.

Use shared validators with `TextField` or call `validate` before submitting application-specific controls. Errors appear after blur or a failed submission. Keep server authorization and validation in place. Use `InfoHint` for supplementary detail.

## Content-first composition

Give each section a clear job. Start with one surface and group related content with spacing and headings. Add a border when it defines a control, separates dense rows, or signals keyboard focus. Let editors and dialogs use their existing surface for content and keep the footer for form actions.

Use the neutral canvas and surface tokens to organize content. Use the shared green accent for the active control and keyboard focus. Check both themes at phone, square BB10, and desktop sizes. Keep labels and touch targets available as the layout adapts.

Use the [content-first tabs reference](https://t-rex-xp.github.io/blackcurrant-ui/?path=/docs/patterns-content-first-tabs--docs) to compare the two `Tabs` variants.

| Style | Use | Selected treatment |
| --- | --- | --- |
| Primary | Switch between peer views in one workspace | A filled tab inside a quiet segmented track |
| Secondary | Move between sections of one page or dialog | An inline label with an underline and an optional leading icon |

Use a readable label for every tab and treat icons as decorative. When labels need more room, the tablist scrolls independently and shows labeled previous and next controls. Those controls pan the tabs without changing the selected panel. Use ordinary links for separate routes and filter controls for narrowing a result set.

Use the settings page as the default reference for multi-section content. Use a dialog only when the task itself needs one, and size it to the content and available viewport.

### Loading, empty, and missing values

Render skeletons only while content is pending. Mirror the loaded layout with the same grid tracks, image dimensions, field groups and action sizes. Use one accessible loading announcement for the region and hide decorative shapes from assistive technology. Shared skeletons honor reduced-motion preferences.

Use `DataGrid.loadingCell` for custom cell geometry. Use `EmptyState` with an app-owned illustration and recovery action for an empty page or filtered result. Show a distinct error message and retry action when a request fails. Show an initial for missing record images and a plain dash for an absent inline value. Static controls inherit these states from their parent view rather than introducing their own skeletons.

### Compact controls, cards, and badges

Use labeled icon buttons for grid toolbar and pagination commands. Use `Button iconOnly` with a shared icon and a meaningful label. On phone widths, the grid groups secondary fields under the record title, keeps row commands in an action strip, and displays paging on one line. The info trigger opens an anchored callout with Escape and outside-click dismissal. Validation pairs a semantic alert icon with the existing error text.

Use `Card` for one item or task with optional preview, header, body, and footer. Use embedded controls for card actions, and the loading option to mirror its sections while data is pending. Use `CounterBadge` for numeric counts and `PresenceBadge` for named availability states. Provide accessible labels for standalone badges. See the [cards and badges reference](https://t-rex-xp.github.io/blackcurrant-ui/?path=/story/patterns-cards-and-badges--desktop).

Use the provider's semantic surface, border, accent, focus, danger, success, and warning values for control styling. Check narrow widths, light and dark mode, keyboard navigation, and reduced motion.

Use `Carousel` for user-controlled browsing with next, previous, and direct slide selection. Use `Avatar` for identity artwork with a fallback and optional presence indicator. Use `MessageBar` for persistent contextual messages and `Toast` for transient feedback with optional title, action, and progress. Toast dismissal stays with the app or stack owner. See the [interactive feedback example](https://t-rex-xp.github.io/blackcurrant-ui/?path=/story/patterns-carousel-and-feedback--message-bar-and-toasts).

Use `NotificationPanel` for the shared notification inbox preview. The default preview shows five events with All and Unread filters, icon-only event actions, and a See more command for additional loaded items. Supply `hasMore` and `onloadmore` for server pagination and `viewAllHref` for a dedicated inbox. The application owns notification state, authorization, read tracking and event targets.

### Inventory pages

Use `PageLayout kind="grid"` for a collection workspace. Keep links to related destinations in the shell and totals in a short summary above the collection. Use `GridToolbar` once. Order the labeled primary action, compact command buttons, status and view controls before the right-aligned search field. Use the toolbar's details slot for disclosed filters and its context slot for selection actions. Compact layouts wrap the command group before search. Use fit sizing on shared Select controls to keep short choices compact.

Use DataGrid for Table, List, or Tiles. Supply record snippets for list and tile modes and place the supplied selection control next to the record identity. Compose records from Card, RecordImage, RecordLink, and StatusBadge. Show each piece of metadata once, and use existing icon actions with accessible names. Use the grid's optional group function for a categorized view of the current page. DataGrid owns the footer and previous/next controls across modes. Servers can supply the current window and filtered total to the grid. Table stays the default for existing callers.

## Control behavior

Apply the [shared control checklist](https://t-rex-xp.github.io/blackcurrant-ui/?path=/docs/guide-control-behavior--docs) to every component and Storybook example. Verify labels, immediate feedback, field errors and recovery, keyboard interactions, cues beyond color, and consistent formats and units. Review native controls with the same checklist as custom compositions.
