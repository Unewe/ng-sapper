import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { App } from '../../app';
import { RootComponent } from './root/root.component';

@Component({
  selector: 'app-life-cycle',
  imports: [CommonModule, RootComponent],
  templateUrl: './life-cycle.component.html',
  styleUrl: './life-cycle.component.css',
})
export class LifeCycleComponent {}
