import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ButtonComponent } from '@bolzplatzarena/components/button';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { TranslatePipe } from '@ngx-translate/core';
import { CodeBlockComponent } from '../code-block/code-block.component';

@Component({
  selector: 'app-loading',
  imports: [ButtonComponent, CodeBlockComponent, FontAwesomeModule, MatButtonModule, MatProgressSpinnerModule, TranslatePipe],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './loading.component.html',
})
export class LoadingComponent {
  protected readonly text = 'Speichern';
  protected readonly longText = 'Speichern & Save & Other words';
  protected readonly example = `<bpa-button type="raised" color="accent" [function]="save">Save</bpa-button>

<!-- submits the form, also with Enter in a field -->
<form [formGroup]="form">
  <bpa-button type="flat" [submit]="true" [function]="save">Save</bpa-button>
</form>

<bpa-button type="icon" ariaLabel="Upload" [function]="upload"><fa-icon icon="arrow-up"></fa-icon></bpa-button>`;
  protected readonly datasource = signal<boolean>(false);

  async click(): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 4000));
  }
}
