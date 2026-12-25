import { PRECONNECT_CHECK_BLOCKLIST } from '@angular/common';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { RootNode } from '../../models/strapi-content.model';
import { StrapiBlockDirective } from './block-template.directive';
import { StrapiRendererComponent } from './strapi-renderer.component';

const createImage = (url: string): RootNode =>
  ({
    type: 'image',
    image: { name: url, url, width: 100, height: 50, hash: url, ext: '.png', mime: 'image/png', size: 1, provider: 'local', createdAt: '', updatedAt: '' },
    children: [{ type: 'text', text: '' }],
  }) as unknown as RootNode;

@Component({
  imports: [StrapiBlockDirective, StrapiRendererComponent],
  template: `
    <bpa-strapi-renderer [content]="content">
      <ng-template bpaStrapiBlock="quote" let-node>
        <aside><bpa-strapi-renderer [content]="node.children"></bpa-strapi-renderer></aside>
      </ng-template>
      <ng-template bpaStrapiBlock="link" let-node>
        <a class="custom" [href]="node.url"><bpa-strapi-renderer [content]="node.children"></bpa-strapi-renderer></a>
      </ng-template>
    </bpa-strapi-renderer>
  `,
})
class CustomBlocksComponent {
  readonly content: RootNode[] = [
    { type: 'quote', children: [{ type: 'link', url: '/team', children: [{ type: 'text', text: 'Team', bold: true }] }] },
    { type: 'paragraph', children: [{ type: 'text', text: 'intro' }] },
  ];
}

describe('StrapiRendererComponent', () => {
  // the missing <link rel="preconnect"> warning is irrelevant in tests
  beforeEach(() => TestBed.configureTestingModule({ providers: [{ provide: PRECONNECT_CHECK_BLOCKLIST, useValue: 'https://example.com' }] }));

  const render = (prioritizeFirstImage: boolean): HTMLImageElement[] => {
    const fixture = TestBed.createComponent(StrapiRendererComponent);
    fixture.componentRef.setInput('content', [
      { type: 'paragraph', children: [{ type: 'text', text: 'intro' }] },
      createImage('https://example.com/a.png'),
      createImage('https://example.com/b.png'),
    ]);
    fixture.componentRef.setInput('prioritizeFirstImage', prioritizeFirstImage);
    fixture.detectChanges();
    return Array.from(fixture.nativeElement.querySelectorAll('img'));
  };

  it('always renders an alt text, falling back to the caption', () => {
    const fixture = TestBed.createComponent(StrapiRendererComponent);
    const withCaption = createImage('https://example.com/c.png') as unknown as { image: { caption: string } };
    withCaption.image.caption = 'Team photo';
    fixture.componentRef.setInput('content', [withCaption, createImage('https://example.com/d.png')]);
    fixture.detectChanges();

    const alts = Array.from<HTMLImageElement>(fixture.nativeElement.querySelectorAll('img')).map(img => img.getAttribute('alt'));
    expect(alts).toEqual(['Team photo', '']);
  });

  it('renders every block type and text format', () => {
    const createText = (value: string, format: object = {}): object => ({ type: 'text', text: value, ...format });
    const fixture = TestBed.createComponent(StrapiRendererComponent);
    fixture.componentRef.setInput('content', [
      ...[1, 2, 3, 4, 5, 6].map(level => ({ type: 'heading', level, children: [createText(`h${level}`)] })),
      { type: 'quote', children: [createText('quote')] },
      { type: 'code', language: 'typescript', children: [createText('if (a) {\n  b();\n}')] },
      { type: 'paragraph', children: [createText('b', { bold: true, underline: true }), createText('i', { italic: true, strikethrough: true }), createText('c', { code: true })] },
      { type: 'paragraph', children: [{ type: 'link', url: 'https://example.com/', children: [createText('link')] }] },
    ]);
    fixture.detectChanges();
    const query = (selector: string): HTMLElement => fixture.nativeElement.querySelector(selector);

    for (const level of [1, 2, 3, 4, 5, 6]) {
      expect(query(`h${level}`).textContent.trim()).toBe(`h${level}`);
    }
    expect(query('blockquote').textContent.trim()).toBe('quote');
    expect(query('pre > code.language-typescript').textContent).toBe('if (a) {\n  b();\n}');
    const [bold, italic] = Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll('p span'));
    expect([bold.style.fontWeight, bold.style.textDecoration]).toEqual(['bold', 'underline']);
    expect([italic.style.fontStyle, italic.style.textDecoration]).toEqual(['italic', 'line-through']);
    expect(query('p code').textContent).toBe('c');
    expect(query('a').getAttribute('href')).toBe('https://example.com/');
    expect(query('a').textContent).toBe('link');
  });

  it('uses block templates, also for blocks nested in another template', () => {
    const fixture = TestBed.createComponent(CustomBlocksComponent);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;

    expect(root.querySelector('blockquote')).toBeNull();
    expect(root.querySelector('aside a.custom')?.getAttribute('href')).toBe('/team');
    expect(root.querySelector('aside a.custom span')?.textContent).toBe('Team');
    expect(root.querySelector('p')?.textContent).toBe('intro');
  });

  it('nests lists inside the preceding item with only valid list children', () => {
    const createItem = (text: string): object => ({ type: 'list-item', children: [{ type: 'text', text }] });
    const fixture = TestBed.createComponent(StrapiRendererComponent);
    fixture.componentRef.setInput('content', [
      { type: 'list', format: 'unordered', children: [createItem('a'), { type: 'list', format: 'ordered', children: [createItem('a1')] }, createItem('b')] },
    ]);
    fixture.detectChanges();

    const root: HTMLElement = fixture.nativeElement;
    expect(Array.from(root.querySelectorAll('ul > li, ol > li')).map(li => li.textContent.trim())).toEqual(['aa1', 'a1', 'b']);
    expect(root.querySelector('ul > li > ol > li')?.textContent).toBe('a1');
    expect(root.querySelectorAll('ul > :not(li), ol > :not(li)').length).toBe(0);
  });

  it('adds no whitespace around text, as line breaks are preserved', () => {
    const fixture = TestBed.createComponent(StrapiRendererComponent);
    const children = [{ type: 'text', text: 'a\nb' }, { type: 'text', text: 'c', bold: true }, { type: 'text', text: 'd', code: true }];
    fixture.componentRef.setInput('content', [{ type: 'paragraph', children }]);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('p').textContent).toBe('a\nbcd');
  });

  it('keeps blank lines', () => {
    const fixture = TestBed.createComponent(StrapiRendererComponent);
    fixture.componentRef.setInput('content', ['a', '', 'b'].map(text => ({ type: 'paragraph', children: [{ type: 'text', text }] })));
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('p').length).toBe(2);
    expect(fixture.nativeElement.querySelectorAll('br').length).toBe(1);
  });

  it('loads all images lazily by default', () => {
    expect(render(false).map(img => img.getAttribute('loading'))).toEqual(['lazy', 'lazy']);
  });

  it('prioritizes only the first image', () => {
    const [first, second] = render(true);

    expect(first.getAttribute('loading')).toBe('eager');
    expect(first.getAttribute('fetchpriority')).toBe('high');
    expect(second.getAttribute('loading')).toBe('lazy');
  });
});
