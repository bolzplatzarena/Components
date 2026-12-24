import { ChangeDetectionStrategy, Component, computed, contentChildren, input, OnChanges, output } from '@angular/core';
import { Sort } from '@angular/material/sort';
import { IconName } from '@fortawesome/fontawesome-svg-core';
import { CellTemplateDirective } from './cell-template.directive';
import { ColumnConfig, InnerTableComponent, RowAction } from './inner-table/inner-table.component';

@Component({
  selector: 'bpa-table',
  templateUrl: './table.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [InnerTableComponent],
  styles: ':host { display: flex; flex-direction: column; flex: 1; }',
})
export class TableComponent<T> implements OnChanges {
  readonly columns = input.required<string[]>();
  readonly dataset = input<T[] | undefined | null>([]);
  readonly translateKey = input('core.components.table.');
  readonly columnConfig = input<{
    [key: string]: ColumnConfig<T>;
  }>();
  readonly progressBar = input<'always' | 'never' | 'auto'>('always');
  readonly sortable = input(true);
  readonly paging = input(true);
  readonly deleteIcon = input<IconName>('skull-crossbones');
  readonly editIcon = input<IconName>('address-card');
  readonly pageSizeOptions = input([10, 20, 50]);

  readonly actions = input<{ delete: boolean; edit: boolean; rowClicked: boolean }>({
    delete: false,
    edit: false,
    rowClicked: false,
  });

  /** Additional entries of the action menu, shown between edit and delete. */
  readonly rowActions = input<RowAction<T>[]>([]);
  readonly defaultSort = input<Sort>();
  /** Shows only rows with this text in one of the visible columns. */
  readonly filter = input('');

  protected readonly cells = contentChildren(CellTemplateDirective);
  protected readonly cellTemplates = computed(() => Object.fromEntries(this.cells().map(cell => [cell.column(), cell.template])));

  readonly rowClicked = output<T>();
  readonly deleteEvent = output<T>();
  readonly editEvent = output<T>();

  protected loading = true;
  protected displayedColumns!: string[];
  protected innerData: T[] | undefined | null = [];

  protected get progress(): boolean {
    const progressBar = this.progressBar();
    return progressBar === 'always' || (progressBar === 'auto' && this.loading);
  }

  ngOnChanges(): void {
    this.displayedColumns = [...this.columns()];
    if (this.actions().delete || this.actions().edit || this.rowActions().length) {
      this.displayedColumns.push('actions');
    }

    this.loading = !this.dataset();
    if (!this.loading) {
      this.innerData = this.dataset();
    }
  }

  protected deleteAction(item: T): void {
    this.deleteEvent.emit(item);
  }

  protected editAction(item: T): void {
    this.editEvent.emit(item);
  }
}
