import { DATE_PIPE_DEFAULT_OPTIONS, DatePipe } from '@angular/common';
import { inject, Injectable, LOCALE_ID, Pipe, PipeTransform } from '@angular/core';

/** Formats a date in the given language. Falls back to LOCALE_ID when the app has not registered locale data for it. */
@Injectable()
@Pipe({ name: 'localizedDate' })
export class LocalizedDatePipe implements PipeTransform {
  private readonly localeId = inject(LOCALE_ID);
  private readonly datePipe = new DatePipe(this.localeId, null, inject(DATE_PIPE_DEFAULT_OPTIONS, { optional: true }));

  transform(value: Date | string | number | null | undefined, lang: string | null, format?: string): string | null {
    // keep a more specific LOCALE_ID such as en-GB when only 'en' is selected
    if (lang && !this.localeId.startsWith(lang)) {
      try {
        return this.datePipe.transform(value, format, undefined, lang);
      } catch {
        // no locale data registered for lang; an invalid date throws again below
      }
    }
    return this.datePipe.transform(value, format);
  }
}
