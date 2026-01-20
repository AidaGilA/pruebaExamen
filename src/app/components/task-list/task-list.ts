import { Component } from '@angular/core';
import { NgForOf, NgIf} from "@angular/common";
import { Task } from '../../models/task';
import { TaskService } from '../../services/task-service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [NgForOf, NgIf, FormsModule],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList {
    //el array listado para guardar todas
    task: Task[] = [];
    // crear 1 elemento vacio para solo guardar 1
    // tiene que ser task | NULL quiere decir puede tener o no algo, de mmnt null
    taskelement: Task | null = null;
    cargado: boolean = false;
    error: boolean = false;
    busca: string = '';
    taskfiltradas: Task[] = [];
  
    constructor(private taskService : TaskService, private router: Router){}

    ngOnInit() {
      this.taskService.getTasks().subscribe({
        //next se ejecuta cuando la API responde bien
          next:(data) => {
            this.task = data;
            this.cargado = true;
          },//error se ejecuta cuando la API falla
          error: () => {
            this.error = true;
            this.cargado = true;
          }
      });
    }

    filtrar(){
        this.taskfiltradas = this.task.filter(t =>
          t.title.toLowerCase().includes(this.busca.toLowerCase())
        );
    }

    verTarea(id: number) {
        this.taskService.getTaskById(id).subscribe(data => {
          alert('Titulo: ' + data.title + '\n' + 'Desripcion: ' + data.descripcion);
        })
    }

    editarTarea(id: number) {
        this.taskService.updateTask(id, this.taskelement!).subscribe((data:any) => {
          this.task = data;
          this.router.navigate(['tasks/edit/', id]);
        });
    }

    deleteTarea(id: number){
      if (confirm("¿Estas seguro que quieres eliminar?")) {
          this.taskService.deleteTask(id).subscribe(() => {
              this.task;
              alert("Eliminado");
          }
          )}
      };

    cambioEstado(task: Task){
      const estado = !task.completed;
      const tareaActualizada: Task = { ...task, completed: estado };
                                     // copia todo -- cambia solo completed
        
        this.taskService.updateTask(task.id!, tareaActualizada) .subscribe(() => { 
            task.completed = estado; // actualiza en pantalla
      }); 
    }
}