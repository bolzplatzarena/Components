import { LowerCasePipe, NgTemplateOutlet } from '@angular/common';
import { AfterViewInit, ChangeDetectionStrategy, Component, inject, input, OnChanges, output, TemplateRef, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSort, MatSortModule, Sort } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { FaIconLibrary, FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconName } from '@fortawesome/fontawesome-svg-core';
import { faAddressCard, faEllipsisVertical, faSkullCrossbones } from '@fortawesome/free-solid-svg-icons';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { merge } from 'rxjs';
import { Dictionary } from '../../../models/dictionary.model';
import { LocalizedDatePipe } from '../../../pipes/localized-date.pipe';
import { getKeyString } from '../../../utils/utils';

export enum ColumnType {
  Unknown = -1,
  Date = 0,
  Enum = 1,
  Number = 2,
}

export interface ColumnConfig<T> {
  type: ColumnType;
  args?: Dictionary<unknown>;
  getter?: (item: T) => string | number | Date | null | undefined;
  cssClass?: string;
  /** Format of date columns as in the Angular date pipe, e.g. 'short' or 'dd.MM.yyyy'. */
  format?: string;
}

export interface RowAction<T> {
  /** The label is translated with translateKey + 'action.' + name. */
  name: string;
  /** Must be registered in the FaIconLibrary by the app. */
  icon: IconName;
  action: (item: T) => void;
  /** Hides the action for single rows. */
  visible?: (item: T) => boolean;
}

@Component({
  selector: 'bpa-inner-table',
  templateUrl: './inner-table.component.html',
  styleUrl: './inner-table.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    FontAwesomeModule,
    LowerCasePipe,
    MatButtonModule,
    MatMenuModule,
    MatPaginatorModule,
    MatProgressBarModule,
    MatSortModule,
    MatTableModule,
    NgTemplateOutlet,
    TranslatePipe,
  ],
  providers: [LocalizedDatePipe],
})
export class InnerTableComponent<T> implements OnChanges, AfterViewInit {
  readonly columns = input.required<string[]>();
  readonly dataset = input<T[]>([]);
  readonly translateKey = input('core.components.table.');
  readonly sortable = input(true);
  readonly paging = input(true);
  readonly displayedColumns = input<string[]>([]);
  readonly columnConfig = input<{
    [key: string]: ColumnConfig<T>;
  }>();
  readonly deleteIcon = input<IconName>('skull-crossbones');
  readonly editIcon = input<IconName>('address-card');
  readonly edit = input(false);
  readonly delete = input(false);
  readonly rowClickedObserved = input(false);
  readonly progress = input(false);
  readonly loading = input(true);
  readonly pageSizeOptions = input([10, 20, 50]);
  readonly rowActions = input<RowAction<T>[]>([]);
  readonly cellTemplates = input<Record<string, TemplateRef<unknown> | undefined>>({});
  readonly defaultSort = input<Sort>();
  readonly filter = input('');

  readonly deleteEvent = output<T>();
  readonly editEvent = output<T>();
  readonly rowClicked = output<T>();

  readonly paginator = viewChild(MatPaginator);
  readonly sort = viewChild(MatSort);

  private readonly translate = inject(TranslateService);
  private readonly datePipe = inject(LocalizedDatePipe);

  constructor() {
    // default icons of the table; custom editIcon/deleteIcon must be registered by the app
    inject(FaIconLibrary).addIcons(faAddressCard, faSkullCrossbones, faEllipsisVertical);
    // the filter searches translated text, so it has to run again when the texts change
    merge(this.translate.onLangChange, this.translate.onTranslationChange, this.translate.onFallbackLangChange)
      .pipe(takeUntilDestroyed())
      .subscribe(() => (this.dataSource.filter = this.getFilter()));
  }

  protected dataSource = new MatTableDataSource<T>();

  ngOnChanges(): void {
    this.dataSource = new MatTableDataSource<T>(this.dataset());
    const sort = this.sort();
    if (sort) {
      this.dataSource.sort = sort;
    }
    this.dataSource.sortData = (data: T[], matSort: MatSort): T[] => this.sortData(data, matSort);
    // search what the user sees, not the raw values
    this.dataSource.filterPredicate = (item: T, filter: string): boolean => this.columns().some(column => this.getText(item, column).toLowerCase().includes(filter));
    this.dataSource.filter = this.getFilter();
    const paginator = this.paginator();
    if (paginator) {
      this.dataSource.paginator = paginator;
    }
  }

  ngAfterViewInit(): void {
    const sort = this.sort();
    if (sort) {
      this.dataSource.sort = sort;
    }
    const paginator = this.paginator();
    if (paginator) {
      this.dataSource.paginator = paginator;
    }
  }

  protected deleteAction(item: T): void {
    this.deleteEvent.emit(item);
  }

  protected editAction(item: T): void {
    this.editEvent.emit(item);
  }

  private getFilter(): string {
    return this.filter().trim().toLowerCase();
  }

  protected getRowActions(item: T): RowAction<T>[] {
    return this.rowActions().filter(action => action.visible?.(item) ?? true);
  }

  protected getText(item: T, column: string): string {
    const config = this.columnConfig()?.[column];
    const value = this.getValue(item, column);
    if (value === null || value === undefined) {
      return '';
    }
    switch (config?.type) {
      case ColumnType.Date:
        return this.datePipe.transform(value as Date | string | number, this.translate.currentLang(), config.format) ?? '';
      case ColumnType.Enum: {
        const key = getKeyString(config.args ?? {}, value) ?? '';
        return this.translate.instant(`${this.translateKey()}${column}.${key}`.toLowerCase());
      }
    }
    return String(value);
  }

  /** The value a cell shows and is sorted by. */
  private getValue(item: T, column: string): unknown {
    const getter = this.columnConfig()?.[column]?.getter;
    return getter ? getter(item) : item[column as keyof T];
  }

  /** Unlike the default of Material, sorts text by the rules of the current language, e.g. Ä next to A. */
  private sortData(data: T[], { active, direction }: MatSort): T[] {
    if (!active || !direction) {
      return data;
    }
    const collator = this.getCollator();
    const compare = (a: string | number | null, b: string | number | null): number => {
      if (a === null || b === null) {
        return Number(a !== null) - Number(b !== null);
      }
      return typeof a === 'number' && typeof b === 'number' ? a - b : collator.compare(String(a), String(b));
    };
    const factor = direction === 'asc' ? 1 : -1;
    return data.sort((a, b) => factor * compare(this.getSortValue(a, active), this.getSortValue(b, active)));
  }

  private getCollator(): Intl.Collator {
    try {
      return new Intl.Collator(this.translate.currentLang() ?? undefined, { numeric: true });
    } catch {
      // the language of the app is not a valid locale, e.g. de_DE
      return new Intl.Collator(undefined, { numeric: true });
    }
  }

  private getSortValue(item: T, property: string): string | number | null {
    const config = this.columnConfig()?.[property];
    const value = this.getValue(item, property);
    if (value === null || value === undefined) {
      return null;
    }
    switch (config?.type) {
      case ColumnType.Number:
        return Number(value);
      case ColumnType.Date:
        return new Date(value as Date | string | number).getTime();
    }
    if (value instanceof Date) {
      return value.getTime();
    }
    return typeof value === 'number' ? value : String(value);
  }
}
