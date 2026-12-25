import { registerLocaleData } from '@angular/common';
import localeDe from '@angular/common/locales/de';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { ColumnConfig, ColumnType, InnerTableComponent } from './inner-table.component';

interface Row {
  name?: string;
  level?: number;
  birthday?: Date | string;
}

describe('InnerTableComponent sorting', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideTranslateService()] }));

  const sortBy = (dataset: Row[], column: keyof Row, columnConfig: { [key: string]: ColumnConfig<Row> } = {}): (string | undefined)[] => {
    const fixture = TestBed.createComponent(InnerTableComponent<Row>);
    fixture.componentRef.setInput('columns', ['name', 'level', 'birthday']);
    fixture.componentRef.setInput('displayedColumns', ['name', 'level', 'birthday']);
    fixture.componentRef.setInput('columnConfig', columnConfig);
    fixture.componentRef.setInput('dataset', dataset);
    fixture.detectChanges();

    const dataSource = (fixture.componentInstance as unknown as { dataSource: MatTableDataSource<Row> }).dataSource;
    const sort = { active: column, direction: 'asc' } as MatSort;
    return dataSource.sortData([...dataSource.data], sort).map(row => row.name);
  };

  it('sorts dates chronologically and puts missing dates first', () => {
    const rows = [
      { name: 'b', birthday: new Date(2000, 0, 1) },
      { name: 'none' },
      { name: 'a', birthday: '1990-05-01' },
      { name: 'c', birthday: new Date(2010, 0, 1) },
    ];

    expect(sortBy(rows, 'birthday', { birthday: { type: ColumnType.Date } })).toEqual(['none', 'a', 'b', 'c']);
  });

  it('sorts numbers numerically and puts missing numbers first', () => {
    const rows = [{ name: 'ten', level: 10 }, { name: 'none' }, { name: 'nine', level: 9 }];

    expect(sortBy(rows, 'level', { level: { type: ColumnType.Number } })).toEqual(['none', 'nine', 'ten']);
  });

  it('does not sort a missing text as the word "undefined"', () => {
    const rows = [{ name: 'zoe' }, { level: 1 }, { name: 'tom' }];

    expect(sortBy(rows, 'name')).toEqual([undefined, 'tom', 'zoe']);
  });

  it('sorts text by the rules of the language and numbers without configuration', () => {
    TestBed.inject(TranslateService).use('de');
    expect(sortBy([{ name: 'Zoe' }, { name: 'Ärger' }, { name: 'anna' }, { name: 'Bob' }], 'name')).toEqual(['anna', 'Ärger', 'Bob', 'Zoe']);

    // not a valid locale, must not break sorting
    TestBed.inject(TranslateService).use('de_DE');
    expect(sortBy([{ name: 'ten', level: 10 }, { name: 'nine', level: 9 }], 'level')).toEqual(['nine', 'ten']);
  });

  it('sorts dates chronologically without date configuration', () => {
    const rows = [
      { name: 'later', birthday: new Date(2024, 0, 1) }, // Monday
      { name: 'earlier', birthday: new Date(2023, 0, 4) }, // Wednesday
    ];

    expect(sortBy(rows, 'birthday')).toEqual(['earlier', 'later']);
  });

  it('treats missing getter values like missing column values', () => {
    const rows = [{ name: 'b', level: 2 }, { name: 'none' }, { name: 'a', level: 1 }];
    const getLevel = (row: Row): number | undefined => row.level;

    expect(sortBy(rows, 'level', { level: { type: ColumnType.Unknown, getter: getLevel } })).toEqual(['none', 'a', 'b']);
  });
});

describe('InnerTableComponent cells and rows', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideTranslateService()] }));

  const create = (row: Row, columnConfig: { [key: string]: ColumnConfig<Row> } = {}): ComponentFixture<InnerTableComponent<Row>> => {
    const fixture = TestBed.createComponent(InnerTableComponent<Row>);
    fixture.componentRef.setInput('columns', ['birthday']);
    fixture.componentRef.setInput('displayedColumns', ['birthday', 'actions']);
    fixture.componentRef.setInput('edit', true);
    fixture.componentRef.setInput('columnConfig', columnConfig);
    fixture.componentRef.setInput('dataset', [row]);
    fixture.detectChanges();
    return fixture;
  };
  const getCell = (fixture: ComponentFixture<unknown>): string => fixture.nativeElement.querySelector('td').textContent.trim();

  it('formats dates in the current language, falling back when its locale data is missing', () => {
    registerLocaleData(localeDe);
    const fixture = create({ birthday: new Date(1970, 11, 14) }, { birthday: { type: ColumnType.Date } });
    const translate = TestBed.inject(TranslateService);
    expect(getCell(fixture)).toBe('Dec 14, 1970');

    translate.use('de');
    fixture.detectChanges();
    expect(getCell(fixture)).toBe('14.12.1970');

    translate.use('fr');
    fixture.detectChanges();
    expect(getCell(fixture)).toBe('Dec 14, 1970');
  });

  it('shows the getter value in date columns', () => {
    const fixture = create({ name: '1990-05-05', birthday: '2000-01-01' }, { birthday: { type: ColumnType.Date, getter: row => row.name as string } });

    expect(getCell(fixture)).toBe('May 5, 1990');
  });

  it('shows nothing when the getter returns nothing, instead of the raw value', () => {
    const birthday = { type: ColumnType.Date, getter: (): undefined => undefined };
    const fixture = create({ birthday: '2000-01-01' }, { birthday });

    expect(getCell(fixture)).toBe('');
  });

  it('emits rowClicked for Enter on the row, but not on its action button', () => {
    const row = { name: 'thor' };
    const fixture = create(row);
    const clicked = jest.fn();
    fixture.componentInstance.rowClicked.subscribe(clicked);
    const element: HTMLElement = fixture.nativeElement.querySelector('tr[mat-row]');
    const pressEnter = (target: Element): boolean => target.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));

    expect(element.hasAttribute('tabindex')).toBe(false);
    pressEnter(element);
    expect(clicked).not.toHaveBeenCalled();

    fixture.componentRef.setInput('rowClickedObserved', true);
    fixture.detectChanges();
    expect(element.tabIndex).toBe(0);
    pressEnter(element.querySelector('button') as Element);
    expect(clicked).not.toHaveBeenCalled();
    pressEnter(element);
    expect(clicked).toHaveBeenCalledWith(row);
  });
});
