import { ApplicationRef, provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ButtonComponent } from './button.component';

describe('ButtonComponent (zoneless)', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] }));

  // let pending promises continue, then wait for the scheduled change detection
  const settle = async (): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve));
    await TestBed.inject(ApplicationRef).whenStable();
  };

  const createButton = async (action: () => Promise<void>): Promise<ComponentFixture<ButtonComponent>> => {
    const fixture = TestBed.createComponent(ButtonComponent);
    fixture.componentRef.setInput('type', 'raised');
    fixture.componentRef.setInput('function', action);
    await fixture.whenStable();
    return fixture;
  };

  const getButton = (fixture: ComponentFixture<ButtonComponent>): HTMLButtonElement => fixture.nativeElement.querySelector('button');
  const getSpinner = (fixture: ComponentFixture<ButtonComponent>): Element | null => fixture.nativeElement.querySelector('mat-spinner');

  it('shows the spinner while the action runs and hides it afterwards', async () => {
    let finish!: () => void;
    const fixture = await createButton(() => new Promise<void>(resolve => (finish = resolve)));

    getButton(fixture).click();
    await settle();
    expect(getSpinner(fixture)).not.toBeNull();
    expect(getButton(fixture).getAttribute('aria-disabled')).toBe('true');

    finish();
    await settle();
    expect(getSpinner(fixture)).toBeNull();
    expect(getButton(fixture).getAttribute('aria-disabled')).toBeNull();
  });

  it('keeps the focus while loading, but ignores further clicks', async () => {
    const action = jest.fn(() => new Promise<void>(() => undefined));
    const fixture = await createButton(action);
    const button = getButton(fixture);
    const click = (): boolean => button.dispatchEvent(new MouseEvent('click', { cancelable: true }));
    expect(click()).toBe(true);
    await settle();

    expect(button.disabled).toBe(false);
    expect(click()).toBe(false);
    expect(action).toHaveBeenCalledTimes(1);
  });

  it('resets the loading state when the action throws', async () => {
    const fixture = await createButton(() => Promise.reject(new Error('failed')));

    // the error is rethrown on purpose so the app's ErrorHandler sees it
    await expect((fixture.componentInstance as unknown as { click: (event: Event) => Promise<void> }).click(new Event('click'))).rejects.toThrow('failed');
    await settle();
    expect(getSpinner(fixture)).toBeNull();
    expect(getButton(fixture).disabled).toBe(false);
  });

  it('supports all types and submits forms only when asked to', async () => {
    const fixture = await createButton(() => Promise.resolve());
    const classes = { raised: 'mat-mdc-raised-button', stroked: 'mat-mdc-outlined-button', flat: 'mat-mdc-unelevated-button', text: 'mat-mdc-button', icon: 'mat-mdc-icon-button' };
    for (const [type, cssClass] of Object.entries(classes)) {
      fixture.componentRef.setInput('type', type);
      await fixture.whenStable();
      expect(getButton(fixture).classList).toContain(cssClass);
      expect(getButton(fixture).type).toBe('button');
    }

    fixture.componentRef.setInput('submit', true);
    fixture.componentRef.setInput('ariaLabel', 'Save');
    fixture.componentRef.setInput('function', undefined);
    await fixture.whenStable();
    expect(getButton(fixture).type).toBe('submit');
    expect(getButton(fixture).getAttribute('aria-label')).toBe('Save');
    getButton(fixture).click();
    await settle();
    expect(getButton(fixture).disabled).toBe(false);
  });
});
