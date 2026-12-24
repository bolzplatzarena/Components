import { Component, provideZonelessChangeDetection, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faSkullCrossbones } from '@fortawesome/free-solid-svg-icons';
import { Sort } from '@angular/material/sort';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { CellTemplateDirective } from './cell-template.directive';
import { ColumnConfig, ColumnType, RowAction } from './inner-table/inner-table.component';
import { TableComponent } from './table.component';

enum Kind {
  Fighter,
  Spy,
}

interface Hero {
  name: string;
  kind?: Kind;
  birthday?: string;
}

@Component({
  imports: [TableComponent, CellTemplateDirective],
  template: `
    <bpa-table
      [columns]="['name', 'kind', 'birthday']"
      [columnConfig]="config"
      [dataset]="heroes()"
      [filter]="filter()"
      [defaultSort]="defaultSort"
      [rowActions]="rowActions()"
      [actions]="{ edit: false, delete: withDelete(), rowClicked: false }"
      translateKey="hero.">
      <ng-template bpaCell="name" let-hero><b>{{ hero.name }}!</b></ng-template>
    </bpa-table>
  `,
})
class HostComponent {
  readonly heroes = signal<Hero[] | null>([
    { name: 'Thor', kind: Kind.Fighter, birthday: '1970-12-14' },
    { name: 'Natasha', kind: Kind.Spy, birthday: '1984-11-22' },
    { name: 'Nobody' },
  ]);
  readonly filter = signal('');
  readonly rowActions = signal<RowAction<Hero>[]>([]);
  readonly withDelete = signal(false);
  readonly defaultSort: Sort = { active: 'name', direction: 'desc' };
  readonly config: { [key: string]: ColumnConfig<Hero> } = {
    kind: { type: ColumnType.Enum, args: Kind, cssClass: 'kind' },
    birthday: { type: ColumnType.Date, format: 'yyyy/MM' },
  };
}

describe('TableComponent', () => {
  let fixture: ComponentFixture<HostComponent>;

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection(), provideTranslateService()] });
    TestBed.inject(FaIconLibrary).addIcons(faSkullCrossbones);
    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('en', { hero: { 'kind': { fighter: 'Warrior', spy: 'Agent' }, 'action': { promote: 'Promote', delete: 'Delete' } }, bpa: { components: { table: { empty: 'No entries' } } } });
    translate.use('en');
    fixture = TestBed.createComponent(HostComponent);
    await fixture.whenStable();
  });

  const getRows = (): string[][] =>
    Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll('tr[mat-row]')).map(row => Array.from(row.querySelectorAll('td')).map(cell => cell.textContent.trim()));

  it('renders cell templates, formats and translations in the default sort order', () => {
    expect(getRows()).toEqual([
      ['Thor!', 'Warrior', '1970/12'],
      ['Nobody!', '', ''],
      ['Natasha!', 'Agent', '1984/11'],
    ]);
    expect(fixture.nativeElement.querySelectorAll('td.kind').length).toBe(3);
  });

  it('filters by the displayed text', async () => {
    fixture.componentInstance.filter.set(' agent ');
    await fixture.whenStable();
    expect(getRows().map(([name]) => name)).toEqual(['Natasha!']);

    fixture.componentInstance.filter.set('1970/');
    await fixture.whenStable();
    expect(getRows().map(([name]) => name)).toEqual(['Thor!']);
  });

  it('updates translated cells and the filter result when the language changes', async () => {
    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('de', { hero: { kind: { fighter: 'Krieger', spy: 'Agentin' } } });
    translate.use('de');
    await fixture.whenStable();
    expect(getRows().map(([, kind]) => kind)).toEqual(['Krieger', '', 'Agentin']);

    fixture.componentInstance.filter.set('krieger');
    await fixture.whenStable();
    expect(getRows().map(([name]) => name)).toEqual(['Thor!']);

    translate.use('en');
    await fixture.whenStable();
    expect(getRows()).toEqual([]);
  });

  it('shows the empty text only for loaded tables without rows', async () => {
    const getEmptyText = (): string | undefined => fixture.nativeElement.querySelector('.empty')?.textContent.trim();
    expect(getEmptyText()).toBeUndefined();

    fixture.componentInstance.filter.set('nothing matches');
    await fixture.whenStable();
    expect(getEmptyText()).toBe('No entries');

    fixture.componentInstance.heroes.set(null);
    await fixture.whenStable();
    expect(getEmptyText()).toBe('');
  });

  it('shows custom actions only on rows where they are visible, with delete last', async () => {
    const promote = jest.fn();
    fixture.componentInstance.rowActions.set([{ name: 'promote', icon: 'skull-crossbones', action: promote, visible: (hero): boolean => hero.name === 'Thor' }]);
    await fixture.whenStable();
    const getMenuButtons = (): HTMLButtonElement[] => Array.from(fixture.nativeElement.querySelectorAll('tr[mat-row] button'));
    expect(getMenuButtons().length).toBe(1);

    fixture.componentInstance.withDelete.set(true);
    await fixture.whenStable();
    expect(getMenuButtons().length).toBe(3);

    getMenuButtons()[0].click();
    await fixture.whenStable();
    const items = Array.from(document.querySelectorAll<HTMLElement>('[mat-menu-item]'));
    expect(items.map(item => item.textContent.trim())).toEqual(['Promote', 'Delete']);
    items[0].click();
    expect(promote).toHaveBeenCalledWith(expect.objectContaining({ name: 'Thor' }));
  });
});
