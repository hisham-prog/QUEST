import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Mediator } from '../mediator';

@Component({
  selector: 'app-day7part1',
  imports: [FormsModule],
  templateUrl: './day7part1.html',
  styleUrl: './day7part1.css',
})
export class Day7part1 {

  constructor( private mid:Mediator){}

  register(data:any){
    console.log(data)
    this.mid.getdatafromC1(data);
  }

}
