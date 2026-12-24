import { Directive, inject, InjectionToken, input, Signal, TemplateRef } from '@angular/core';
import { StrapiNode } from '../../models/strapi-content.model';

// lists are left out: their items are no blocks, so a renderer inside the template could not show them
export type StrapiBlockType = Exclude<StrapiNode['type'], 'text' | 'list'>;

export type StrapiTemplates = Partial<Record<StrapiNode['type'], TemplateRef<unknown>>>;

export const STRAPI_TEMPLATES = new InjectionToken<Signal<StrapiTemplates>>('bpa strapi templates');

/** Replaces the output of a block type: `<ng-template bpaStrapiBlock="link" let-node>...</ng-template>` inside `bpa-strapi-renderer`. */
@Directive({ selector: 'ng-template[bpaStrapiBlock]' })
export class StrapiBlockDirective {
  readonly type = input.required<StrapiBlockType>({ alias: 'bpaStrapiBlock' });
  readonly template = inject<TemplateRef<unknown>>(TemplateRef);
}
