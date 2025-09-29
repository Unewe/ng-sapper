import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { fromEvent } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './root.component.html',
  styleUrl: './root.component.css',
  // changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RootComponent implements AfterViewInit {
  cdr = inject(ChangeDetectorRef);
  root = viewChild<ElementRef<HTMLElement>>('root');
  level = input(0);
  counter = 0;

  getLevel() {
    if (this.root().nativeElement.classList.contains('clicked')) {
      this.root().nativeElement.classList.remove('clicked');
      this.root().nativeElement.classList.add('un-clicked');
    } else if (this.root().nativeElement.classList.contains('un-clicked')) {
      this.root().nativeElement.classList.remove('un-clicked');
      this.root().nativeElement.classList.add('up-clicked');
    } else {
      this.root().nativeElement.classList.remove('up-clicked');
      this.root().nativeElement.classList.add('clicked');
    }

    return this.level();
  }

  ngAfterViewInit(): void {
    fromEvent(this.root().nativeElement, 'click').subscribe(() => {
      this.counter = this.counter + 1;
      // this.cdr.markForCheck();
    });
  }
}
