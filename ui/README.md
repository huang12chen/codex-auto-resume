# Desktop interface

| Area | Files |
| --- | --- |
| Task editor and history | [Markup](index.html) and [event handlers](app.js) |
| Quota countdown and scheduled times | [Time helpers](time.mjs) |
| English and Chinese labels | [Translations](i18n.mjs) |
| Floating timer | [Renderer](orb.js) and [pointer handling](orb-interaction.mjs) |
| Appearance | [Base styles](style.css) and [desktop theme](ron-theme.css) |

Use `npm run smoke` from the repository root to check both languages with [sample data](../scripts/README.md). When changing reset timing, check the [scheduler](../src/core/engine.mjs) as well as the displayed time.
