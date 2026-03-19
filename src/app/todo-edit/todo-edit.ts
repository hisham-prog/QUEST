import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Mediatorapi } from '../mediatorapi';
import { JsonPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-edit',
  imports: [JsonPipe,FormsModule],
  templateUrl: './todo-edit.html',
  styleUrl: './todo-edit.css',
})
export class TodoEdit {

  constructor(private rut: ActivatedRoute,private mediator:Mediatorapi){}

  idnum:any;
  mydata:any;

  ngOnInit(): void{
    // alert("Todo Edit page - In a real app,this would be a form to ")
    const id = this.rut.snapshot.paramMap.get('id');
    this.idnum = id;
    this.mediator.getTodoById(this.idnum).subscribe((data: any) =>{
      console.log(data);
      this.mydata = data;
    });
  }


  saveTodo() {
  console.log("Updated data:", this.mydata);

  this.mediator.updateTodo(this.idnum, this.mydata).subscribe({
    next: (res: any) => {
      alert("Todo updated successfully!");
      this.rut.navigate(['/todo_edit']);
      console.log(res);
    },
    error: (err: any) => {
      console.error(err);
      alert("Update failed!");
    }
  });
  
}

}
