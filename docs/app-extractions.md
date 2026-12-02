# BBID and App World components

These components accept data, labels and callbacks from the application. Routing, authorization, catalog APIs and policy writes belong in the consumer.

| Export | Source and behavior |
| --- | --- |
| `Breadcrumb`, `breadcrumb.html`, `breadcrumb.css` | BBID portal breadcrumb macros and App World’s responsive trail. The same CSS serves both renderers. |
| `ToggleField` | BBID’s policy switch. Supports native form submission, optional help text and a bindable checked state. |
| `PasswordInput` | App World password input. Preserves native attributes and labels, toggles masking, and restores masking on submit or page hide. |
| `GridToolbar`, `RecordLink` | App World’s inventory toolbar and record cells. Use the existing DataGrid toolbar when the grid owns filtering. |
| `StatusBadge` | App World’s publishing badge and BBID’s status pattern. Consumers supply the visible label and semantic tone. |
| `StarPicker`, `Stars` | App World’s interactive rating and read-only rating. Consumers supply localization and commit the chosen rating. |
| `SkeletonCard`, `CopyableCodeBlock` | App World’s catalog loading cards and publisher command examples. Clipboard failures leave the code selectable. |

Open [BBID policy settings](https://t-rex-xp.github.io/blackcurrant-ui/?path=/story/reference-implementations-bbid-and-app-world--bbid-policy-settings) or [App World release inventory](https://t-rex-xp.github.io/blackcurrant-ui/?path=/story/reference-implementations-bbid-and-app-world--app-world-release-inventory) to try the controls.

## Provenance

- BBID portal breadcrumb and policy patterns came from commit `9717520d4978790e669a02bb21aa715ff6fd1c14`.
- App World web components came from commit `8fbe1ecd72d07b54e7bc600e7a23abb6c121e78b`.
