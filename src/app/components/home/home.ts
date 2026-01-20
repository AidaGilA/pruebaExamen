import { Component } from '@angular/core';
import { TaskService } from '../../services/task-service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
    completadas = 0;
    pendientes = 0;

    constructor(private taskService: TaskService){}

    ngOnInit(){
        this.taskService.getTasks().subscribe(data => {
          this.completadas = data.filter(t => t.completed).length;
          this.pendientes = data.filter(t => !t.completed).length;
        });
    }
}
