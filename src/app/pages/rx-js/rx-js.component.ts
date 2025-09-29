import {
  AfterContentInit,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  OnInit,
  viewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButton } from '@angular/material/button';
import { fromEvent, interval, Observable } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-rx-js.component',
  imports: [CommonModule, MatButton],
  templateUrl: './rx-js.component.html',
  styleUrl: './rx-js.component.css',
})
export class RxJsComponent implements OnInit, AfterContentInit {
  button = viewChild<{ _elementRef: ElementRef<HTMLButtonElement> }>('button');
  destroyRef = inject(DestroyRef);
  buttonStream$?: Observable<unknown>;

  ngOnInit(): void {
    interval(1000).pipe(takeUntilDestroyed(this.destroyRef)).subscribe();
  }

  ngAfterContentInit(): void {
    this.buttonStream$ = fromEvent(
      this.button()._elementRef.nativeElement,
      'click'
    );
  }
}
