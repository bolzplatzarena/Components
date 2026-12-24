import { JsonPipe, NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import {
  CodeBlockNode,
  DefaultInlineNode,
  HeadingBlockNode,
  ImageBlockNode,
  LinkInlineNode,
  ListBlockNode,
  ListItemInlineNode,
  ParagraphBlockNode,
  QuoteBlockNode,
  RootNode,
  TextInlineNode,
} from '../../../models/strapi-content.model';
import { CodeRendererComponent } from '../code-renderer/code-renderer.component';
import { HeadingRendererComponent } from '../heading-renderer/heading-renderer.component';
import { ImageRendererComponent } from '../image-renderer/image-renderer.component';
import { LinkRendererComponent } from '../link-renderer/link-renderer.component';
import { QuoteRendererComponent } from '../quote-renderer/quote-renderer.component';
import { TextRendererComponent } from '../text-renderer/text-renderer.component';

type SupportedNodes = RootNode | DefaultInlineNode;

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
  readonly content = input.required<SupportedNodes[]>();
  readonly debug = input.required<boolean>();
  readonly prioritizeFirstImage = input(false);

  protected readonly firstImageIndex = computed(() => this.content().findIndex(node => node.type === 'image'));

  protected readonly isParagraph = (node: SupportedNodes): node is ParagraphBlockNode => node.type === 'paragraph';
  protected readonly isText = (node: SupportedNodes): node is TextInlineNode => node.type === 'text';
  protected readonly isLink = (node: SupportedNodes): node is LinkInlineNode => node.type === 'link';
  protected readonly isHeading = (node: SupportedNodes): node is HeadingBlockNode => node.type === 'heading';
  protected readonly isCode = (node: SupportedNodes): node is CodeBlockNode => node.type === 'code';
  protected readonly isQuote = (node: SupportedNodes): node is QuoteBlockNode => node.type === 'quote';
  protected readonly isList = (node: SupportedNodes): node is ListBlockNode => node.type === 'list';
  protected readonly isImage = (node: SupportedNodes): node is ImageBlockNode => node.type === 'image';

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
