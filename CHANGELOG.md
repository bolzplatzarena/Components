# Changelog

The library version follows the Angular version it is built for (0.22.x for Angular 22).

## 0.22.3

First release since 0.21.0. Contains breaking changes, see [Migration from 0.21 to 0.22](projects/components/README.md#migration-from-021-to-022).

### Breaking changes

- button: a button inside a form only submits it with `[submit]="true"`. Before, every click submitted the form.
- button: while loading it is only blocked with `aria-disabled`, no longer with `disabled`, so that it keeps the focus. Tests that check `disabled` need a change.
- table: `cssClass` of a column is now also set on its data cells, not only on the header.
- Requires Angular 22, Angular Material 22, `@ngx-translate/core` 18 and `@fortawesome/angular-fontawesome` 5.
- `ComponentsModule` was removed. Use `providePaginatorTexts()` instead of `importProvidersFrom(ComponentsModule)`.
- Table and dialog moved to their own entry points `@bolzplatzarena/components/table` and `@bolzplatzarena/components/dialog`. The primary entry point only contains the enum helpers and no longer depends on Angular Material.
- `DialogLayoutComponent` no longer extends `DialogComponent`; its `dialog` input is required.
- `ComponentsService` was removed (it was unused).

### Features

- table: custom cell content with `<ng-template bpaCell="column" let-item>`.
- table: own menu entries with `rowActions`, which can be hidden per row.
- table: `filter` input searches the displayed text of the visible columns.
- table: `defaultSort` input and `format` for date columns.
- table: a text is shown when there are no rows. It uses the new translation key `bpa.components.table.empty`.
- dialog: button texts with `okayKey` and `cancelKey`, and Material dialog options such as `width` for `open` and `confirm`.
- button: new types `flat`, `text` and `icon`, `submit` and `ariaLabel` inputs, and `function` is optional.
- strapi: replace the output of a block type with `<ng-template bpaStrapiBlock="link" let-node>`, for example to use the Angular router.
- strapi: code blocks get the class `language-x`. The renderer is no longer experimental.
- strapi: `prioritizeFirstImage` input loads the first image eagerly for LCP.

### Fixes

- button: loading state resets when the action throws, and updates in zoneless apps.
- table: date columns sort chronologically, rows with missing values sort consistently.
- table: `editIcon` and `deleteIcon` inputs reach the inner table.
- table: paginator labels update when translations change.
- table: dates follow the current ngx-translate language if its Angular locale data is registered.
- table: `getter` values are also shown in date and enum columns, not only used for sorting.
- table: text is sorted by the rules of the current language (Ä next to A, upper and lower case mixed), and numbers sort numerically without `ColumnType.Number`.
- table: `getter` may return a `Date` or nothing.
- table: clickable rows can be focused and activated with the Enter key.
- table: progress bar and action button have a translated label for screen readers. The progress bar uses the new translation key `bpa.components.table.loading`.
- table: layout uses plain CSS, so it no longer needs tailwind in the consuming app.
- dialog: the Enter key does not submit invalid forms.
- dialog: the OK button only mentions Enter where the key submits the dialog, the cancel button only mentions Esc where it closes it.
- dialog: the types `DialogData` and `FormDialogData` are exported.
- strapi: strikethrough text is rendered, inline code keeps its formatting with other marks, code blocks keep whitespace.
- strapi: line breaks inside text blocks are kept, and no extra spaces are added around formatted text.
- strapi: empty paragraphs are shown as blank lines.
- strapi: lists render valid HTML, nested lists are placed inside the preceding item.
- strapi: images always get an alt text, falling back to the caption.

### Build

- Library is built with `@angular/build:library` instead of ng-packagr.
- FontAwesome icons are imported from the ESM package root (no CommonJS warnings).
- `npm ci` works without `--legacy-peer-deps`.
