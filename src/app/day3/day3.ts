import { Component } from '@angular/core';

@Component({
  selector: 'app-day3',
  imports: [],
  templateUrl: './day3.html',
  styleUrl: './day3.css',
})
export class Day3 {

msg='Hello,from Day3 Component';
t="radio";
type="checkbox";


display(s:string){
  alert("Buton Clicked");
  console.log("Button Clicked");
  console.log(s);
}
}
