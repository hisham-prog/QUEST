import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Mediatorapi } from '../mediatorapi';

@Component({
  selector: 'app-day8',
  imports: [FormsModule],
  templateUrl: './day8.html',
  styleUrl: './day8.css',
})
export class Day8 {
  constructor( private mediatorapi:Mediatorapi ){}
  
   create(todo:any){
    console.log(todo);

    this.mediatorapi.saveTodo(todo).subscribe(
      (res:any)=>{
        console.log(res)
      }
     
      // (response:any) => {
      //   console.log('//////////');
      //   console.log("To-Do saved successfully:", response);
      // },
      // (error:any) => {
      //   console.error("Error saving To-Do item:", error);
      // }
       
    );


}
}
