import { Component } from '@angular/core';
import { NgTooltipModule } from 'ng-tooltip';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgTooltipModule, MatButtonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  user = { name: 'Angular Developer' };
}
