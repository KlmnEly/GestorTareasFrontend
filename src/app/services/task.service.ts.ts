import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface UserDTO {
  id_user: number;
  name: string;
}

export interface TaskStatusDTO {
  id_task_status: number;
  name: string; 
}

export interface GroupTaskDTO {
  id_group_task: number;
  name: string;
}

export interface CreateTaskDTO {
  group_task_id: number; 
  user_id: number;
  task_status_id: number;
  name: string;
  description?: string;
  date?: string; 
  is_active?: boolean;
}

export interface UpdateTaskDTO {
  group_task_id?: number;
  user_id?: number;
  task_status_id?: number;
  name?: string;
  description?: string;
  date?: string;
  is_active?: boolean;
}

export interface TaskResponseDTO {
  id: number;
  name: string;
  description: string;
  date: string; 
  isActive: boolean;

  user: UserDTO;
  taskStatus: TaskStatusDTO;
  groupTask: GroupTaskDTO;

  groupTaskId: number;
  userId: number;
  taskStatusId: number;
}


@Injectable({
  providedIn: 'root'
})
export class TaskServiceTs {
  private apiUrl = 'http://localhost:3000/api/v1/tasks';

  constructor (private http: HttpClient) { }

  getAllTasks(): Observable<TaskResponseDTO[]> {
    return this.http.get<TaskResponseDTO[]>(this.apiUrl);
  }

  getTaskById(id: number): Observable<TaskResponseDTO> {
    return this.http.get<TaskResponseDTO>(`${this.apiUrl}/${id}`);
  }

  createTask(taskData: CreateTaskDTO): Observable<TaskResponseDTO> {
    return this.http.post<TaskResponseDTO>(this.apiUrl, taskData);
  }

  updateTask(id: number, taskData: UpdateTaskDTO): Observable<TaskResponseDTO> {
    // Usar PATCH es lo más común para actualizaciones parciales
    return this.http.patch<TaskResponseDTO>(`${this.apiUrl}/${id}`, taskData);
  }

  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
