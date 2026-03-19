import { Component } from '@angular/core';
import { Mediatorapi } from '../mediatorapi';
import { Router } from '@angular/router';


@Component({
  selector: 'app-dayview',
  imports: [],
  templateUrl: './dayview.html',
  styleUrl: './dayview.css',
})
export class Dayview {

    mydata:any;
  constructor(private mediator:Mediatorapi,private rot:Router){} 
  ngOnInit(): void {

  

    this.mediator.getTodos().subscribe((data:any)=>{
      console.log(data);
      this.mydata=data;
    })
  }
  deleteTodo(id:number){

    console.log("Deleting todo with id: " + id);
    this.mediator.deleteTodo(id).subscribe((response:any)=>{
      console.log(response);

      alert("Todo deleted successfully");
      this.ngOnInit();
    })
  }
  editTodo(id:number){
    console.log("Editing todo with id: " +id);
 
      alert("Editing todo with id: " + id);
      this.rot.navigate(['/todo_edit',id]);

    }
    ;
    }
    
    
  
