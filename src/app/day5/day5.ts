import { CurrencyPipe, JsonPipe, LowerCasePipe, UpperCasePipe,DatePipe } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-day5',
  imports: [JsonPipe,UpperCasePipe,LowerCasePipe,CurrencyPipe,DatePipe],
  templateUrl: './day5.html',
  styleUrl: './day5.css',
})
export class Day5 {
  day:string = '13';
  employee={
    name:'hisham',
    dob:"23-01-2001",
    salary:50000
  }

}
