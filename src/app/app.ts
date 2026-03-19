import { Component, signal } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { Day1 } from './day1/day1';
import { Day2 } from './day2/day2';
import { Day3 } from './day3/day3';
import { Day4 } from './day4/day4';
import { Day5 } from './day5/day5';
import { Day6 } from './day6/day6';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,RouterModule,] ,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('myanguproj');
}
