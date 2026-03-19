import { CurrencyPipe, JsonPipe, LowerCasePipe, UpperCasePipe,DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { SamplepipePipe } from '../samplepipe-pipe';

@Component({
  selector: 'app-day5',
  imports: [JsonPipe,UpperCasePipe,LowerCasePipe,CurrencyPipe,DatePipe,SamplepipePipe],
  templateUrl: './day5.html',
  styleUrl: './day5.css',
})
export class Day5 {
  day:string = '13';

  employee={
    name:'hisham',
    dob:"2-01-2001",
    salary:50000
  }
  employees={
    name:'stefin',
    dob:"2-01-2001",
    salary:50000
  }


}
