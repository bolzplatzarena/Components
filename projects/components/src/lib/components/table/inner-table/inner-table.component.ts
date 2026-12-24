import { LowerCasePipe } from '@angular/common';
import { AfterViewInit, ChangeDetectionStrategy, Component, inject, input, OnChanges, output, viewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { FaIconLibrary, FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconName } from '@fortawesome/fontawesome-svg-core';
import { faAddressCard, faEllipsisVertical, faSkullCrossbones } from '@fortawesome/free-solid-svg-icons';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { Dictionary } from '../../../models/dictionary.model';
import { EnumKeyPipe } from '../../../pipes/enum-key.pipe';
import { LocalizedDatePipe } from '../../../pipes/localized-date.pipe';

export enum ColumnType {
  Unknown = -1,
  Date = 0,
  Enum = 1,
  Number = 2,
}

export interface ColumnConfig<T> {
  type: ColumnType;
  args?: Dictionary<unknown>;
  getter?: (item: T) => string | number;
  cssClass?: string;
}

@Component({
  selector: 'bpa-inner-table',
  templateUrl: './inner-table.component.html',
  styleUrl: './inner-table.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    EnumKeyPipe,
    FontAwesomeModule,
    LocalizedDatePipe,
    LowerCasePipe,
    MatButtonModule,
    MatMenuModule,
    MatPaginatorModule,
    MatProgressBarModule,
    MatSortModule,
    MatTableModule,
    TranslatePipe,
  ],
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

  readonly deleteEvent = output<T>();
  readonly editEvent = output<T>();
  readonly rowClicked = output<T>();

  readonly paginator = viewChild(MatPaginator);
  readonly sort = viewChild(MatSort);

  protected readonly ColumnType = ColumnType;
  protected readonly currentLang = inject(TranslateService).currentLang;

  constructor() {
    // default icons of the table; custom editIcon/deleteIcon must be registered by the app
    inject(FaIconLibrary).addIcons(faAddressCard, faSkullCrossbones, faEllipsisVertical);
  }

  protected dataSource!: MatTableDataSource<T>;

  ngOnChanges(): void {
    this.dataSource = new MatTableDataSource<T>(this.dataset());
    const sort = this.sort();
    if (sort) {
      this.dataSource.sort = sort;
    }
    // Material types the accessor as string | number, but its sortData handles null explicitly
    this.dataSource.sortingDataAccessor = (item: T, property: string): string | number => this.getSortingAccessor(item, property) as string | number;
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

  /** The value a cell shows and is sorted by. */
  protected getValue(item: T, column: string): unknown {
    const getter = this.columnConfig()?.[column]?.getter;
    return getter ? getter(item) : item[column as keyof T];
  }

  private getSortingAccessor(item: T, property: string): string | number | null {
    const config = this.columnConfig()?.[property];
    const value = this.getValue(item, property);
    if (value === null || value === undefined) {
      // MatTableDataSource sorts null consistently to one end, NaN or 'undefined' would not
      return null;
    }
    switch (config?.type) {
      case ColumnType.Number:
        return Number(value);
      case ColumnType.Date:
        return new Date(value as Date | string | number).getTime();
    }
    return config?.getter ? (value as string | number) : String(value);
  }
}
