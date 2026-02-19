import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { TooltipDirective } from 'ng-tooltip';

@Component({
  selector: 'app-root',
  imports: [MatButtonModule, MatCardModule, MatChipsModule, MatIconModule, TooltipDirective],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
