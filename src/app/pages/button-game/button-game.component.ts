import { Component } from '@angular/core';

@Component({
  selector: 'app-button-game',
  imports: [],
  templateUrl: './button-game.component.html',
  styleUrl: './button-game.component.css',
  standalone: true,
})
export class ButtonGameComponent {
  player_1 = 10;
  player_2 = 10;

  result = '';

  player_1_hit() {
    this.player_2 = this.player_2 - 1;

    if (this.player_2 == 0) {
      this.result = 'Игрок 1 победил!!!';
      this.startNewGame();
    }
  }

  player_2_hit() {
    this.player_1 = this.player_1 - 1;

    if (this.player_1 == 0) {
      this.result = 'Игрок 2 победил!!!';
      this.startNewGame();
    }
  }

  startNewGame() {
    this.player_1 = 10;
    this.player_2 = 10;

    setTimeout(() => {
      this.result = '';
    }, 3000);
  }
}
