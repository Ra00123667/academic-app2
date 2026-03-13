import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'; // Cliente para peticiones HTTP
import { Observable } from 'rxjs'; // Manejo de flujos de datos asíncronos

@Injectable({
  providedIn: 'root' // Hace que el servicio esté disponible en toda la app
})
export class ApiService {
  // URL base de la API externa (Requerimiento de API funcional)
  private baseUrl = 'https://rickandmortyapi.com/api';

  constructor(private http: HttpClient) { }

  /**
   * Obtiene el listado de personajes de la API.
   * @param page Número de página para la paginación.
   * @returns Un Observable con la respuesta de la API.
   */
  getCharacters(page: number = 1): Observable<any> {
    // Realiza una petición GET dinámica usando template strings
    return this.http.get(`${this.baseUrl}/character?page=${page}`);
  }
}