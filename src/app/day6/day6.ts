import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-day6',
  imports: [FormsModule],
  templateUrl: './day6.html',
  styleUrl: './day6.css',
})
export class Day6 {
  register(val:any){
    console.log(val);
  }
  
}
