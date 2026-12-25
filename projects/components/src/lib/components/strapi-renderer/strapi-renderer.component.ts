import { ChangeDetectionStrategy, Component, computed, contentChildren, inject, input, Signal } from '@angular/core';
import { StrapiNode } from '../../models/strapi-content.model';
import { STRAPI_TEMPLATES, StrapiBlockDirective, StrapiTemplates } from './block-template.directive';
import { InnerStrapiRendererComponent } from './inner-strapi-renderer/inner-strapi-renderer.component';

@Component({
  selector: 'bpa-strapi-renderer',
  imports: [InnerStrapiRendererComponent],
  providers: [{ provide: STRAPI_TEMPLATES, useFactory: (): Signal<StrapiTemplates> => inject(StrapiRendererComponent).templates }],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './strapi-renderer.component.html',
  // inherited by all text blocks to keep line breaks; code blocks set their own white-space
  styles: ':host { white-space: pre-line; }',
})
export class StrapiRendererComponent {
  readonly content = input.required<StrapiNode[]>();
  readonly debug = input<boolean>(false);
  /** Loads the first top-level image eagerly with high fetch priority (LCP image); all others stay lazy. */
  readonly prioritizeFirstImage = input(false);

  private readonly blocks = contentChildren(StrapiBlockDirective);
  // a renderer inside a block template keeps using the templates around it
  private readonly parentTemplates = inject(STRAPI_TEMPLATES, { optional: true, skipSelf: true });

  readonly templates = computed<StrapiTemplates>(() => ({
    ...this.parentTemplates?.(),
    ...Object.fromEntries(this.blocks().map(block => [block.type(), block.template])),
  }));
}
