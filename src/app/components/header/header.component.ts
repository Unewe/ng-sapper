import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTabLink, MatTabNav, MatTabNavPanel } from '@angular/material/tabs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [CommonModule, MatTabNav, MatTabLink, MatTabNavPanel],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent implements OnInit {
  router = inject(Router);
  links = ['rx-js', 'life-cycle', 'form-example'];
  activeLink = signal<string>('');

  ngOnInit() {
    this.activeLink.set(
      this.links.find(
        (value) => window.location.pathname.startsWith(`/${value}`) ?? ''
      )
    );

    if (!this.activeLink()) {
      void this.router.navigate([this.links[0]]);
      this.activeLink.set(this.links[0]);
    }
  }
}
