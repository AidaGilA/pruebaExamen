import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Task } from '../models/task';
//importa la interfaz

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  //creo al variable de la url
  private url = 'https://jsonplaceholder.typicode.com/todos';
  // creo el constructor para usar httpCLient
  constructor(private http: HttpClient){}

  //metodos SIEMPRE RETURN
  // get recoge TODO asi que e sun array []
  getTasks(){
    return this.http.get<Task[]>(this.url);
  }
  // este se centra en 1 id asi que task es 1 solo elemento, NO []
  // escribe la url / id
  getTaskById(id: number) {
    return this.http.get<Task>(`${this.url}/${id}`);
  }
  //PUT Y POST ESPERAN 2 ELEMENTOS (1,el body)
  //pasa parametros 1 elemento asi que NO [] 
  createTask(task: Task) {
    return this.http.post<Task>(this.url, task);
  }
  // siempre id es parametro, el otro body
  updateTask(id: number, task : Task) {
    return this.http.put<Task>(`${this.url}/${id}`, task);
  }
  // siempre id
  deleteTask(id: number){
    return this.http.delete<Task>(`${this.url}/${id}`);
  }
}