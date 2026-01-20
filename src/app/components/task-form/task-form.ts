import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { Task } from '../../models/task';
import { TaskService } from '../../services/task-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [FormsModule, NgIf, NgFor],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})

export class TaskForm {
    task = {
      title:'',
      descripcion: '',
      prioridad: '',
      completed: false
    };

    opciones = ['alta', 'media', 'baja'];
                //importas el servicio           el router, para navegar    ActivatedRoute, para leer url actual
    constructor(private taskService : TaskService, private router : Router, private route: ActivatedRoute) {}

    ngOnInit(){
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {   // EDITAR → cargar datos
            this.taskService.getTaskById(Number(id)).subscribe( t => {
              this.task = t;
            });
        }
    }

    guardar(task: Task){
      this.taskService.createTask(this.task).subscribe(data => {
          console.log('guardado', data);
          this.router.navigate(['/tasks']);	
      });      
    } 
}

