import { Component, inject, OnInit, Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { provideTranslateService } from '@ngx-translate/core';
import { Observable, of, Subject } from 'rxjs';
import { DialogLayoutComponent } from './components/dialog-layout/dialog-layout.component';
import { DialogComponent } from './components/dialog.component';
import { FormDialogComponent } from './components/form-dialog.component';
import { DialogService } from './services/dialog.service';

@Component({
  template: '<bpa-dialog-layout [dialog]="this" translateKey="dialog"></bpa-dialog-layout>',
  imports: [DialogLayoutComponent],
})
class NameDialogComponent extends FormDialogComponent<{ name: string }> {
  readonly form = inject(FormBuilder).nonNullable.group({ name: ['', Validators.required] });
}

// declares the form without initializer and creates it only in ngOnInit
@Component({
  template: '<bpa-dialog-layout [dialog]="this" translateKey="dialog"></bpa-dialog-layout>',
  imports: [DialogLayoutComponent],
})
class LateFormDialogComponent extends FormDialogComponent<{ name: string }> implements OnInit {
  form!: FormGroup;

  ngOnInit(): void {
    this.form = new FormBuilder().nonNullable.group({ name: ['', Validators.required] });
  }
}

// a plain dialog that happens to have a 'form' property must not be treated as a form dialog
@Component({
  template: '<bpa-dialog-layout [dialog]="this" translateKey="dialog"></bpa-dialog-layout>',
  imports: [DialogLayoutComponent],
})
class PlainDialogWithFormPropertyComponent extends DialogComponent<boolean> {
  readonly form = 'contact';

  submit(): void {
    this.close(true);
  }
}

describe('FormDialogComponent', () => {
  const close = jest.fn();
  const keydown = new Subject<KeyboardEvent>();

  beforeEach(() => {
    close.mockClear();
    TestBed.configureTestingModule({
      providers: [
        { provide: MatDialogRef, useValue: { close, keydownEvents: (): Subject<KeyboardEvent> => keydown, afterClosed: (): Subject<void> => new Subject() } },
        { provide: MAT_DIALOG_DATA, useValue: { translateKey: 'dialog' } },
        provideTranslateService(),
      ],
    });
  });

  it('does not close with an invalid form, not even via Enter', () => {
    const dialog = TestBed.createComponent(NameDialogComponent).componentInstance;
    (dialog as unknown as { registerEnterKey: boolean }).registerEnterKey = true;

    keydown.next(new KeyboardEvent('keydown', { key: 'Enter' }));

    expect(close).not.toHaveBeenCalled();
    expect(dialog.form.touched).toBe(true);
  });

  it('enables the OK button of the layout only for a valid form', async () => {
    const fixture = TestBed.createComponent(NameDialogComponent);
    const getOkButton = (): HTMLButtonElement => fixture.nativeElement.querySelectorAll('button')[1];
    fixture.detectChanges();
    expect(getOkButton().disabled).toBe(true);

    fixture.componentInstance.form.setValue({ name: 'Thor' });
    fixture.detectChanges();
    await fixture.whenStable();
    expect(getOkButton().disabled).toBe(false);
  });

  it('recognizes a form that is only created in ngOnInit', () => {
    const fixture = TestBed.createComponent(LateFormDialogComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('button')[1].disabled).toBe(true);
  });

  it('keeps the OK button enabled for a plain dialog with a form property', async () => {
    const fixture = TestBed.createComponent(PlainDialogWithFormPropertyComponent);
    fixture.detectChanges();
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelectorAll('button')[1].disabled).toBe(false);
  });

  it('mentions Enter on the OK button only where Enter works', () => {
    const getOkText = (component: Type<unknown>, registerEnterKey = false): string => {
      const fixture = TestBed.createComponent(component);
      (fixture.componentInstance as { registerEnterKey: boolean }).registerEnterKey = registerEnterKey;
      fixture.detectChanges();
      return fixture.nativeElement.querySelectorAll('button')[1].textContent;
    };

    expect(getOkText(NameDialogComponent)).not.toContain('(Enter)');
    expect(getOkText(NameDialogComponent, true)).toContain('(Enter)');
    expect(getOkText(PlainDialogWithFormPropertyComponent)).toContain('(Enter)');
  });

  it('mentions Esc on the cancel button only where Esc works', () => {
    const getCancelText = (registerEscKey: boolean): string => {
      const fixture = TestBed.createComponent(NameDialogComponent);
      (fixture.componentInstance as unknown as { registerEscKey: boolean }).registerEscKey = registerEscKey;
      fixture.detectChanges();
      return fixture.nativeElement.querySelector('button').textContent;
    };

    expect(getCancelText(true)).toContain('(Esc)');
    expect(getCancelText(false)).not.toContain('(Esc)');
  });

  it('closes with the form value when valid', () => {
    const dialog = TestBed.createComponent(NameDialogComponent).componentInstance;
    dialog.form.setValue({ name: 'Thor' });

    dialog.submit();

    expect(close).toHaveBeenCalledWith({ name: 'Thor' });
  });
});

describe('DialogService.confirm', () => {
  const setup = (confirmed: boolean): DialogService => {
    TestBed.configureTestingModule({ providers: [{ provide: MatDialog, useValue: { open: (): { afterClosed: () => Observable<boolean> } => ({ afterClosed: (): Observable<boolean> => of(confirmed) }) } }] });
    return TestBed.inject(DialogService);
  };

  it('runs the action only when confirmed', async () => {
    const action = jest.fn();

    await setup(true).confirm('dialog.delete', action);

    expect(action).toHaveBeenCalledTimes(1);
  });

  it('skips the action and resolves false when cancelled', async () => {
    const action = jest.fn();
    const service = setup(false);

    await service.confirm('dialog.delete', action);

    expect(action).not.toHaveBeenCalled();
    await expect(service.confirm('dialog.delete')).resolves.toBe(false);
  });

  it('passes button texts and dialog options on, with and without an action', async () => {
    const open = jest.fn(() => ({ afterClosed: (): Observable<undefined> => of(undefined) }));
    TestBed.configureTestingModule({ providers: [{ provide: MatDialog, useValue: { open } }] });
    const service = TestBed.inject(DialogService);
    const expected = { disableClose: false, width: '300px', data: { translateKey: 'dialog.delete', okayKey: 'delete', cancelKey: undefined } };
    const options = { okayKey: 'delete', width: '300px', disableClose: false };
    const action = jest.fn();

    await expect(service.confirm('dialog.delete', options)).resolves.toBe(false);
    await service.confirm('dialog.delete', action, options);

    expect(open).toHaveBeenNthCalledWith(1, expect.anything(), expected);
    expect(open).toHaveBeenNthCalledWith(2, expect.anything(), expected);
    expect(action).not.toHaveBeenCalled();
  });

  it('shows the custom button texts', async () => {
    TestBed.configureTestingModule({ providers: [provideTranslateService()] });
    const result = TestBed.inject(DialogService).confirm('dialog.delete', { okayKey: 'delete', cancelKey: 'keep' });
    TestBed.tick();
    const [cancel, okay] = Array.from(document.querySelectorAll<HTMLButtonElement>('mat-dialog-actions button'));

    expect(cancel.textContent).toContain('keep');
    expect(okay.textContent).toContain('delete');
    okay.click();
    await expect(result).resolves.toBe(true);
  });
});
