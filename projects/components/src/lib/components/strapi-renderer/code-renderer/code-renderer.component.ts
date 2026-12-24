import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'bpa-code-renderer',
  templateUrl: './code-renderer.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './code-renderer.component.css',
})
export class CodeRendererComponent {
  /** Set as class language-x, which syntax highlighters look for. */
  readonly language = input<string>();
}
