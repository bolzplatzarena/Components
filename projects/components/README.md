# Components

This library includes components for angular.

## Get started

This library uses the following tools / libraries:

- @fortawesome/angular-fontawesome
- @fortawesome/free-solid-svg-icons
- @ngx-translate/core

The components are fully translatable but the configuration needs to be done by your own in you application or libray:

```
import * as en from './i18n/en.json';

export class AppModule {
  constructor(translate: TranslateService) {
    translate.setTranslation('en', en, true);
    translate.use('en');
  }
}
```

The example could be find in the repository.

## Entry points

Every feature has its own entry point, so you only bundle what you use. The primary entry point has no Angular Material dependency.

| Entry point | Contents |
|---|---|
| `@bolzplatzarena/components` | `EnumKeyPipe`, `getTranslatableFrom`, `getKeyString`, `isDefined`, `SelectOption` |
| `@bolzplatzarena/components/table` | `TableComponent`, `ColumnConfig`, `ColumnType`, `providePaginatorTexts`, `PaginatorTexts` |
| `@bolzplatzarena/components/dialog` | `DialogService`, `DialogComponent`, `FormDialogComponent`, `DialogLayoutComponent` |
| `@bolzplatzarena/components/button` | `ButtonComponent` |
| `@bolzplatzarena/components/strapi` | `StrapiRendererComponent`, `RootNode` |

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

#### Enum

This configuration can be used if a property of the data is an enum type. The tables generates are translate key
automatically, so you can use the translate config file to give the enum value a term.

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
        "loading": "Tabelle wird geladen"
      }
    }
  },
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

The library is in experimental state and is not recommended for production use because it does not support all types of the strapi content.
The component supports the following types:

- paragraph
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
- code (no syntax highlighting)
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
