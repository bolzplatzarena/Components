# Components

This library includes components for angular.

## Get started

```
npm install @bolzplatzarena/components @angular/material @fortawesome/angular-fontawesome @fortawesome/free-solid-svg-icons @ngx-translate/core
```

No module is needed, import the components where you use them. All texts are translated with ngx-translate:

```
import * as en from './i18n/en.json';

bootstrapApplication(AppComponent, { providers: [provideTranslateService()] });

export class AppComponent {
  constructor() {
    const translate = inject(TranslateService);
    translate.setTranslation('en', en, true);
    translate.use('en');
  }
}
```

The [demo app](https://github.com/bolzplatzarena/Components/tree/main/src/app) in the repository shows all components.

## Entry points

Every feature has its own entry point, so you only bundle what you use. The primary entry point has no Angular Material dependency.

| Entry point | Contents |
|---|---|
| `@bolzplatzarena/components` | `EnumKeyPipe`, `getTranslatableFrom`, `getKeyString`, `isDefined`, `SelectOption` |
| `@bolzplatzarena/components/table` | `TableComponent`, `CellTemplateDirective`, `ColumnConfig`, `ColumnType`, `RowAction`, `providePaginatorTexts`, `PaginatorTexts` |
| `@bolzplatzarena/components/dialog` | `DialogService`, `DialogComponent`, `FormDialogComponent`, `DialogLayoutComponent`, `ConfirmOptions`, `DialogOptions`, `DialogData`, `FormDialogData` |
| `@bolzplatzarena/components/button` | `ButtonComponent` |
| `@bolzplatzarena/components/strapi` | `StrapiRendererComponent`, `StrapiBlockDirective`, `StrapiBlockType`, `RootNode`, `StrapiNode` |

## Usage

In the template of your components you can add the following

```
<bpa-table [columnConfig]="config"
           [columns]="['name', 'level', 'type', 'health', 'birthday']"
           [dataset]="data"
           [actions]="{ delete: true, edit: true, rowClicked: false }"
           (deleteEvent)="die($event)"
           (editEvent)="view($event)"
           translateKey="hero.components.hero-list."></bpa-table>
```

The only inputs needed are `columns` and `dataset`.

### Sorting

Sorting is enabled by default but it can be disabled by setting `sortable` to false.
Text is sorted by the rules of the current language. Use `ColumnType.Number` for numbers that arrive as text.
Set the initial order with `[defaultSort]="{ active: 'name', direction: 'asc' }"`.

### Filter

`filter` shows only the rows that contain the given text in one of the visible columns. It searches the displayed text,
so translated enum values and formatted dates are found. For columns with a cell template it searches the value of the column.

### Actions

Enable the actions you handle with the `actions` input. `edit` and `delete` add an action menu to each row,
`rowClicked` makes the rows clickable with the mouse and the Enter key:

```
<bpa-table [columns]="columns"
           [dataset]="data"
           [actions]="{ edit: true, delete: true, rowClicked: true }"
           (editEvent)="edit($event)"
           (deleteEvent)="delete($event)"
           (rowClicked)="view($event)"></bpa-table>
```

Add your own entries with `rowActions`. They appear between edit and delete, and the label is translated with
`translateKey` + `action.` + `name`. Register the icon in the `FaIconLibrary`.

```
readonly rowActions: RowAction<Hero>[] = [
  { name: 'promote', icon: 'arrow-up', action: hero => this.promote(hero), visible: hero => hero.level < 100 },
];
```

### Custom cells

Import `CellTemplateDirective` and add a template for the column. Sorting still uses the value of the column.

```
<bpa-table [columns]="['name', 'level']" [dataset]="data">
  <ng-template bpaCell="name" let-hero><a [routerLink]="hero.id">{{ hero.name }}</a></ng-template>
</bpa-table>
```

If the rows are clickable, call `$event.stopPropagation()` in the click handlers of buttons and links inside the cell.

### Small screens

The table does not scroll on its own, because that would break its sticky header. Wrap it in an element with `overflow: auto`
if it can get wider than the screen.

### Column Configuration

The column configuration can be used for custom columns:

```
  readonly config: { [key: string]: ColumnConfig } = {
    'birthday': { type: ColumnType.Date },
    'type': { type: ColumnType.Enum, args: MyEnum },
  };
```

#### Date

The value (a `Date`, ISO string or timestamp) is formatted with the date pipe in the current ngx-translate language.
Register the Angular locale data of every language other than English, otherwise the date is formatted with `LOCALE_ID`:

```
import { registerLocaleData } from '@angular/common';
import localeDe from '@angular/common/locales/de';

registerLocaleData(localeDe);
```

`format` takes a format of the date pipe, for example `{ type: ColumnType.Date, format: 'short' }`.

#### Enum

This configuration can be used if a property of the data is an enum type. The tables generates are translate key
automatically, so you can use the translate config file to give the enum value a term.

#### CSS class

`cssClass` is set on the header and all cells of the column, for example to set the width or alignment.

### Paging

Add `providePaginatorTexts()` to the providers of your application to translate the paginator labels via ngx-translate,
or provide your own implementation of `MatPaginatorIntl`. No module import is needed; the table registers its icons itself.

```
import { providePaginatorTexts } from '@bolzplatzarena/components/table';

bootstrapApplication(AppComponent, {
  providers: [provideTranslateService(), providePaginatorTexts()],
});
```

The following translation keys are used:

```
  "bpa": {
    "components": {
      "table": {
        "items-per-page": "Einträge pro Seite",
        "page": "Seite {{ page }} von {{ amountPages }}",
        "next-page": "Nächste Seite",
        "last-page": "Letzte Seite",
        "first-page": "Erste Seite",
        "previous-page": "Vorherige Seite",
        "loading": "Tabelle wird geladen",
        "empty": "Keine Einträge"
      }
    }
  },
```

## Dialogs

`DialogService.confirm` asks for a confirmation, `open` shows your own dialog. Both take options of the Angular Material
dialog, such as `width`, as last parameter. `confirm` also takes the translation keys of the button labels.
Dialogs do not close on a click outside, set `disableClose: false` to allow it.

```
const confirmed = await this.dialog.confirm('dialog.confirm_delete');

await this.dialog.confirm('dialog.confirm_delete', () => this.delete(item), { okayKey: 'global.delete', width: '480px' });

this.dialog.open(MyDialogComponent, data, { width: '600px' });
```

The title and text of `confirm` are the translations of `dialog.confirm_delete.title` and `dialog.confirm_delete.content`.
The default button labels are:

```
  "bpa": {
    "global": { "no": "Abbrechen", "okay": "Okay" }
  },
```

### Own dialogs

Extend `DialogComponent`, or `FormDialogComponent` for a form. The form dialog closes with the value of the form,
and its OK button is disabled while the form is invalid. `bpa-dialog-layout` adds title and buttons, set their labels with
`okayKey` and `cancelKey`.

```
@Component({
  imports: [DialogLayoutComponent, MatFormFieldModule, MatInputModule, ReactiveFormsModule],
  template: `
    <bpa-dialog-layout [dialog]="this" translateKey="dialog.rename">
      <form [formGroup]="form">
        <mat-form-field><input matInput formControlName="name" /></mat-form-field>
      </form>
    </bpa-dialog-layout>
  `,
})
export class RenameDialogComponent extends FormDialogComponent<{ name: string }, Hero> {
  // Enter submits the dialog, by default only Esc is handled
  protected override registerEnterKey = true;

  readonly form = inject(FormBuilder).nonNullable.group({ name: [this.data.item?.name ?? '', Validators.required] });
}

this.dialog.open<RenameDialogComponent, { name: string } | undefined>(RenameDialogComponent, { item: hero })
  .subscribe(value => value && this.rename(hero, value.name));
```

## Button

`bpa-button` shows a spinner and stays disabled until the promise of its `function` is settled.
The `type` is `raised`, `stroked`, `flat`, `text` or `icon`. Set `ariaLabel` for icon buttons.

```
<bpa-button type="flat" [function]="save">Save</bpa-button>
```

Inside a form it submits only with `[submit]="true"`. The `function` is then also called for Enter in a form field,
and it is called even if the form is invalid.

## Enum helpers

`getTranslatableFrom` turns an enum into options for a select, `enumKey` shows the key of an enum value:

```
// labelTranslateKey is 'hero.types.' + key in lower case
readonly items = getTranslatableFrom<HeroType>(HeroType, 'hero.types');

{{ HeroType.Scientist | enumKey: HeroType }}
```

## Migration from 0.21 to 0.22

0.22 requires Angular 22, `@ngx-translate/core` 18 and `@fortawesome/angular-fontawesome` 5.

- Import the table and dialog from their own entry points:

  ```
  import { providePaginatorTexts, TableComponent } from '@bolzplatzarena/components/table';
  import { DialogService } from '@bolzplatzarena/components/dialog';
  ```

- Replace `importProvidersFrom(ComponentsModule)` with `providePaginatorTexts()` in your providers.
- `DialogLayoutComponent` requires its `dialog` input.

## Migration from < 0.15 to > 0.15

As the signal outputs in angular do not have a possibility to check for observers, you need to enable the actions with the `actions` input, see [Actions](#actions).

## Strapi

The library includes a component to display content of the wysiwyg editor of strapi.

There is a single entry point for the strap called ```@bolzplatzarena/components/strapi```. Everything is standalone no module needs to be imported.

### Support

The component supports all types of the strapi blocks editor:

- paragraph (empty paragraphs are kept as blank lines)
- simple text
  - bold
  - italic
  - underline
  - strikethrough
  - inline code
  - hyperlink
- headlines 1 - 6
- list
  - unordered
  - ordered
- quote
- code (no syntax highlighting, but the language is set as class, for example `language-typescript`)
- image (url, width, height, alt)

### How to use it

Normally the data comes from the api and is a property of the control using the wysiwyg editor.

Example data:

```

protected readonly strapiContent: RootNode[] = [{
type: 'paragraph',
children: [{type: 'text', text: 'Hello World!'}, {type: 'text', text: 'This is a test.'}]
}, {
type: 'paragraph',
children: [{type: 'text', text: 'Hello World!'}, {type: 'text', text: 'This is a test.'}]
}];

```

Example template:

```

<bpa-strapi-renderer [content]="strapiContent"></bpa-strapi-renderer>

```

### Custom blocks and router links

Import `StrapiBlockDirective` to replace the output of a block type: `paragraph`, `heading`, `quote`, `code`, `image` or `link`.
Lists cannot be replaced, but links inside them can. Render the children with another `bpa-strapi-renderer`, it uses the same templates.

For example, open internal links with the Angular router (for URLs without query parameters or fragment):

```
<bpa-strapi-renderer [content]="strapiContent">
  <ng-template bpaStrapiBlock="link" let-node>
    @if (node.url.startsWith('/')) {
      <a [routerLink]="node.url"><bpa-strapi-renderer [content]="node.children"></bpa-strapi-renderer></a>
    } @else {
      <a [href]="node.url"><bpa-strapi-renderer [content]="node.children"></bpa-strapi-renderer></a>
    }
  </ng-template>
</bpa-strapi-renderer>
```

### Images

Images are rendered with `NgOptimizedImage` and loaded lazily. If the content starts with an image above the fold
(LCP image), set `prioritizeFirstImage` to load the first image eagerly with high fetch priority. All other images stay lazy.

```
<bpa-strapi-renderer [content]="strapiContent" [prioritizeFirstImage]="true"></bpa-strapi-renderer>
```

Add a preconnect for the image host to the `<head>` of your `index.html`, otherwise Angular warns in development mode:

```
<link rel="preconnect" href="https://your-strapi-host" />
```
