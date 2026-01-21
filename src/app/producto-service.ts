import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Producto } from './producto';

/**
 * El servicio es responsable de la comunicación con el backend (API REST).
 * @Injectable permite que Angular lo inyecte automáticamente donde se necesite.
 */
@Injectable({
    providedIn: 'root' // Indica que el servicio está disponible en toda la aplicación
})
export class ProductoService {
    // URL base donde se encuentra nuestra API de Spring Boot
    private urlBase = "http://localhost:8081/inventario-app/productos";

    // Inyectamos HttpClient para realizar peticiones HTTP (GET, POST, etc.)
    private clienteHttp = inject(HttpClient);

    /**
     * Obtiene la lista de todos los productos desde el servidor.
     * Retorna un 'Observable', que es un objeto que emitirá los datos cuando la respuesta llegue.
     */
    obtenerProductosLista(): Observable<Producto[]> {
        return this.clienteHttp.get<Producto[]>(this.urlBase);
    }
    agregarProducto(producto: Producto): Observable<object> {
        return this.clienteHttp.post<Producto>(this.urlBase, producto);
    }
    obtenerProductoPorId(id:number){
        return this.clienteHttp.get<Producto>(`${this.urlBase}/${id}`);
    }
   actualizarProducto(id:number, producto:Producto){
    return this.clienteHttp.put<Producto>(`${this.urlBase}/${id}`, producto);
   }
   eliminarProducto(id:number){
    return this.clienteHttp.delete<Producto>(`${this.urlBase}/${id}`);
   }
}