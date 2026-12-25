import { Directive, inject, input, TemplateRef } from '@angular/core';

/** Custom content for the cells of a column: `<ng-template bpaCell="name" let-item>...</ng-template>` inside `bpa-table`. */
@Directive({ selector: 'ng-template[bpaCell]' })
export class CellTemplateDirective {
  readonly column = input.required<string>({ alias: 'bpaCell' });
  readonly template = inject<TemplateRef<unknown>>(TemplateRef);
}
