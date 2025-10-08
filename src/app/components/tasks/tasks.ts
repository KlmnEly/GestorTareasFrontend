import { Component, OnInit } from '@angular/core';
import { TaskResponseDTO, TaskServiceTs } from '../../services/task.service.ts';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css'
})  
export class Tasks implements OnInit {
  tasks: TaskResponseDTO[] = [];
  loading: boolean = true;
  error: string | null = null;

  // 1. Inyección del servicio de tareas
  constructor (private taskService: TaskServiceTs) { }

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.loading = true;
    this.error = null;

    // 2. Uso del servicio para obtener las tareas
    this.taskService.getAllTasks().subscribe({
      // El bloque 'next' se ejecuta si la llamada a la API es exitosa
      next: (data: TaskResponseDTO[]) => {
        this.tasks = data;
        this.loading = false;
      },
      // El bloque 'error' se ejecuta si hay un error en la llamada a la API
      error: (err) => {
        this.error = 'Error al cargar las tareas. Por favor, inténtalo de nuevo más tarde.';
        this.loading = false;
      },
      // El bloque 'complete' se ejecuta al finalizar la llamada, sea exitosa o con error
      complete: () => {
        console.log('Carga de tareas finalizada.');
      }
    });
  }
}
