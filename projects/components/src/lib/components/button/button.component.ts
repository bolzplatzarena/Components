import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { MatButtonAppearance, MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

const APPEARANCES = { raised: 'elevated', stroked: 'outlined', flat: 'filled', text: 'text' } satisfies Record<string, MatButtonAppearance>;

@Component({
  selector: 'bpa-button',
  imports: [MatButtonModule, MatProgressSpinnerModule, NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './button.component.html',
})
export class ButtonComponent {
  readonly type = input.required<keyof typeof APPEARANCES | 'icon'>();
  /** Called on click; also when a submit button is triggered with Enter in a form field. */
  readonly function = input<() => Promise<void> | void>();
  /** Submits the surrounding form on click. */
  readonly submit = input(false);
  /** Needed for icon buttons, as they have no text. */
  readonly ariaLabel = input<string>();

  readonly disabled = input<boolean>(false);
  readonly color = input<'primary' | 'accent' | 'warn'>('primary');

  protected readonly loading = signal(false);
  protected readonly appearance = computed<MatButtonAppearance>(() => {
    const type = this.type();
    return type === 'icon' ? 'text' : APPEARANCES[type];
  });

  protected async click(event: Event): Promise<void> {
    if (this.loading()) {
      // the button stays focusable while loading, so it still gets clicks and would submit its form
      event.preventDefault();
      return;
    }
    this.loading.set(true);
    try {
      await this.function()?.();
    } finally {
      this.loading.set(false);
    }
  }
}
