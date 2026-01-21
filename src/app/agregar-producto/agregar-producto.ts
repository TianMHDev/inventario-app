import { Component, inject } from '@angular/core';
import { ProductoService } from '../producto-service';
import { FormsModule } from '@angular/forms';
import { Producto } from '../producto';
import { Router } from '@angular/router';

/**
 * Componente para agregar un nuevo producto.
 * Usa FormsModule para vincular los datos del formulario con el objeto Producto.
 */
@Component({
  selector: 'app-agregar-producto',
  standalone: true, // Indica que el componente es autónomo
  imports: [FormsModule], // Importamos FormsModule para usar [(ngModel)] en el HTML
  templateUrl: './agregar-producto.html',
})
export class AgregarProducto {
  // Instanciamos un nuevo producto que se llenará con los datos del formulario
  Producto: Producto = new Producto();

  // Inyectamos los servicios necesarios
  private productoService = inject(ProductoService);
  private enrutador = inject(Router);

  /**
   * Método que se llama al enviar el formulario (ngSubmit).
   */
  onSubmit() {
    this.agregarProducto();
  }

  /**
   * Llama al servicio para guardar el producto en la base de datos.
   */
  private agregarProducto() {
    this.productoService.agregarProducto(this.Producto).subscribe({
      next: (datos) => {
        // Si se guarda con éxito, volvemos a la lista
        this.irListaProductos();
      },
      error: (error: any) => {
        console.error('Error al guardar el producto:', error);
      }
    });
  }

  /**
   * Redirige al usuario a la ruta principal de la lista de productos.
   */
  private irListaProductos() {
    this.enrutador.navigate(['/productos']);
  }
}
