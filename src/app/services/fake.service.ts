import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class FakeService {
  getString(): Observable<string> {
    return new Observable((subscriber) => {
      console.log('REQUEST');
      setTimeout(() => {
        subscriber.next('Result');
        subscriber.complete();
      }, 3000);
    });
  }
}
