import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { ButtonGameComponent } from './pages/button-game/button-game.component';

@Component({
  imports: [RouterModule, HeaderComponent, ButtonGameComponent],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  standalone: true,
})
export class App {}
