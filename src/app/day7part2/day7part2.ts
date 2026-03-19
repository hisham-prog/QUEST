import { Component } from '@angular/core';
import { Mediator } from '../mediator';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-day7part2',
  imports: [JsonPipe],
  templateUrl: './day7part2.html',
  styleUrl: './day7part2.css',
})
export class Day7part2 {

  constructor(private mid:Mediator){

  }
  mydata:any;

  ngOnInit(){
    console.log('--------Day7part2------')
    this.mydata=this.mid.senddatatoC2();

    console.log("data in C2",this.mydata);
  }

}
