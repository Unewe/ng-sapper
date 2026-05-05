import {
  AfterViewInit,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  OnInit,
  signal,
  ViewChild,
  viewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButton } from '@angular/material/button';
import { fromEvent, interval, map, switchMap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FakeService } from '../../services/fake.service';
import { LexoRank } from 'lexorank';
import { NgScrollbar } from 'ngx-scrollbar';

let i = 0;

@Component({
  selector: 'app-rx-js',
  imports: [CommonModule, MatButton],
  templateUrl: './rx-js.component.html',
  styleUrl: './rx-js.component.css',
})
export class RxJsComponent implements OnInit, AfterViewInit {
  myDiv = viewChild<ElementRef<HTMLDivElement>>('myDiv');

  fakeService = inject(FakeService);
  destroy$ = inject(DestroyRef);
  button = viewChild<{ _elementRef: ElementRef<HTMLButtonElement> }>('button');
  strings = signal<Array<string>>([]);

  ngOnInit(): void {
    // ignore
  }

  ngAfterViewInit(): void {
    fromEvent(this.button()._elementRef.nativeElement, 'click')
      .pipe(
        map(() => `Значение ${i++}`),
        switchMap((value) => this.fakeService.getString(value)),
        takeUntilDestroyed(this.destroy$)
      )
      .subscribe((value) => {
        this.strings.update((prev) => [...prev, value]);
      });
  }
}
