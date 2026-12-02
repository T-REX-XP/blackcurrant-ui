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
