import { JsonPipe, NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import {
  CodeBlockNode,
  HeadingBlockNode,
  ImageBlockNode,
  LinkInlineNode,
  ListBlockNode,
  ListItemInlineNode,
  ParagraphBlockNode,
  QuoteBlockNode,
  StrapiNode,
  TextInlineNode,
} from '../../../models/strapi-content.model';
import { STRAPI_TEMPLATES } from '../block-template.directive';
import { CodeRendererComponent } from '../code-renderer/code-renderer.component';
import { HeadingRendererComponent } from '../heading-renderer/heading-renderer.component';
import { ImageRendererComponent } from '../image-renderer/image-renderer.component';
import { LinkRendererComponent } from '../link-renderer/link-renderer.component';
import { QuoteRendererComponent } from '../quote-renderer/quote-renderer.component';
import { TextRendererComponent } from '../text-renderer/text-renderer.component';

interface ListEntry {
  item?: ListItemInlineNode;
  lists: ListBlockNode[];
}

@Component({
  selector: 'bpa-inner-strapi-renderer',
  imports: [
    TextRendererComponent,
    LinkRendererComponent,
    HeadingRendererComponent,
    CodeRendererComponent,
    QuoteRendererComponent,
    ImageRendererComponent,
    JsonPipe,
    NgTemplateOutlet,
  ],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './inner-strapi-renderer.component.html',
})
export class InnerStrapiRendererComponent {
  readonly content = input.required<StrapiNode[]>();
  readonly debug = input.required<boolean>();
  readonly prioritizeFirstImage = input(false);

  protected readonly templates = inject(STRAPI_TEMPLATES);

  protected readonly firstImageIndex = computed(() => this.content().findIndex(node => node.type === 'image'));

  protected readonly isParagraph = (node: StrapiNode): node is ParagraphBlockNode => node.type === 'paragraph';
  /** Blank lines in the editor, shown like in the official renderer of Strapi. An empty p would have no height. */
  protected readonly isEmptyParagraph = (node: StrapiNode): boolean =>
    node.type === 'paragraph' && node.children.length === 1 && node.children[0].type === 'text' && node.children[0].text === '';
  protected readonly isText = (node: StrapiNode): node is TextInlineNode => node.type === 'text';
  protected readonly isLink = (node: StrapiNode): node is LinkInlineNode => node.type === 'link';
  protected readonly isHeading = (node: StrapiNode): node is HeadingBlockNode => node.type === 'heading';
  protected readonly isCode = (node: StrapiNode): node is CodeBlockNode => node.type === 'code';
  protected readonly isQuote = (node: StrapiNode): node is QuoteBlockNode => node.type === 'quote';
  protected readonly isList = (node: StrapiNode): node is ListBlockNode => node.type === 'list';
  protected readonly isImage = (node: StrapiNode): node is ImageBlockNode => node.type === 'image';

  /** Strapi puts nested lists next to the items, valid HTML needs them inside the preceding item. */
  protected groupItems(list: ListBlockNode): ListEntry[] {
    const entries: ListEntry[] = [];
    for (const child of list.children) {
      if (child.type === 'list-item') {
        entries.push({ item: child, lists: [] });
      } else if (entries.length) {
        entries[entries.length - 1].lists.push(child);
      } else {
        entries.push({ lists: [child] });
      }
    }
    return entries;
  }
}
