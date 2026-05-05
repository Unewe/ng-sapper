import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class FakeService {
  getString(value: string): Observable<string> {
    return new Observable((subscriber) => {
      console.log('REQUEST');
      setTimeout(() => {
        subscriber.next(value.toUpperCase());
        subscriber.complete();
      }, 3000);
    });
  }
}
