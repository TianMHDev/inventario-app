import { Component, inject } from '@angular/core';
import { Producto } from '../producto';
import { ProductoService } from '../producto-service';
import { Router } from '@angular/router';

/**
 * Componente para mostrar el listado de productos.
 * Un componente en Angular une la lógica (TS), la vista (HTML) y los estilos (CSS).
 */
@Component({
  selector: 'app-producto-lista', // Etiqueta HTML para usar este componente
  imports: [], // Otros componentes o módulos que necesitemos usar aquí
  templateUrl: './producto-lista.html', // Ruta al archivo de diseño visual
})
export class ProductoLista {
  // Arreglo para almacenar los productos que traeremos del backend
  productos!: Producto[];

  // Inyectamos el servicio de productos para poder usar sus métodos
  private productoService = inject(ProductoService);
  private router = inject(Router);

  /**
   * ngOnInit se ejecuta automáticamente cuando el componente se inicia.
   * Es el lugar ideal para cargar datos iniciales.
   */
  ngOnInit() {
    this.obtenerProductos();
  }

  /**
   * Llama al servicio para obtener los productos y se "suscribe" al resultado.
   * Como la petición es asíncrona, necesitamos suscribirnos para reaccionar cuando lleguen los datos.
   */
   private obtenerProductos(): void {
    this.productoService.obtenerProductosLista().subscribe({
      next: (datos) => {
        // 'next' se ejecuta cuando recibimos los datos exitosamente
        this.productos = datos;
      },
      error: (err) => {
        // 'error' se ejecuta si algo sale mal (ej: el backend está apagado)
        console.error('Error al obtener la lista de productos:', err);
      },
    });
  }

  editarProducto(id:number){
    this.router.navigate(['/editar-producto', id]);
  }
  eliminarProducto(id:number){
    this.productoService.eliminarProducto(id).subscribe({
      next: (datos) => {
        this.obtenerProductos();
      },
      error: (err) => {
        console.error('Error al eliminar el producto:', err);
      },
    });
  }
}

