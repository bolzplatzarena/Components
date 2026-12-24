import { ComponentType } from '@angular/cdk/overlay';
import { inject, Injectable, TemplateRef } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { firstValueFrom, Observable, switchMap } from 'rxjs';
import { SimpleDialogComponent, SimpleDialogData } from '../components/simple-dialog/simple-dialog.component';

/** Options of the Angular Material dialog, e.g. width; the data has its own parameter. */
export type DialogOptions = Omit<MatDialogConfig, 'data'>;

export type ConfirmOptions = DialogOptions & Omit<SimpleDialogData, 'translateKey'>;

@Injectable({ providedIn: 'root' })
export class DialogService {
  private readonly dialog = inject(MatDialog);

  open<T, R, C = unknown>(component: ComponentType<T> | TemplateRef<T>, data?: C, options?: DialogOptions): Observable<R> {
    return this.dialog
      .open(component, {
        disableClose: true,
        ...options,
        data,
      })
      .afterClosed();
  }

  confirm(translateKey: string, options?: ConfirmOptions): Promise<boolean>;
  confirm(translateKey: string, action: () => Promise<void> | void, options?: ConfirmOptions): Promise<void>;
  confirm(translateKey: string, actionOrOptions?: (() => Promise<void> | void) | ConfirmOptions, actionOptions?: ConfirmOptions): Promise<void | boolean> {
    const action = typeof actionOrOptions === 'function' ? actionOrOptions : undefined;
    const { okayKey, cancelKey, ...options } = (typeof actionOrOptions === 'function' ? actionOptions : actionOrOptions) ?? {};
    return firstValueFrom(
      // undefined when closed by the backdrop, which needs disableClose: false
      this.open<SimpleDialogComponent, boolean | undefined>(SimpleDialogComponent, { translateKey, okayKey, cancelKey }, options).pipe(
        switchMap(async value => {
          if (value && action) {
            await action();
          }
          return value ?? false;
        }),
      ),
    );
  }
}
