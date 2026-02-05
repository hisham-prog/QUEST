import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-day4',
  imports: [FormsModule],
  templateUrl: './day4.html',
  styleUrl: './day4.css',
})
export class Day4 {


msg='Hello,from Day4 Component';
t="radio";

display(s:string){
  alert("Button clicked")
  console.log(s)
}

changetext:string='initialtext';
newtext="haiiiiii";


time:number=15;

places :string[] = ['New York','London','Paris','Tokyo','Sydney'];

students:any[] =[
  {name:'Alice',age:20,grade:'A' },
  {name:'ram',age:19,grade:'B' },
  {name:'geetha',age:14,grade:'C' },



]

}
