import { Component, inject } from '@angular/core';
import { Producto } from '../producto';
import { ProductoService } from '../producto-service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

/**
 * Componente para editar un producto existente.
 * Utiliza ActivatedRoute para escuchar el ID que viene en la URL.
 */
@Component({
  selector: 'app-editar-producto',
  imports: [FormsModule],
  templateUrl: './editar-producto.html',
})
export class EditarProducto {
  // Objeto que se vincula con el formulario para editar datos
  producto: Producto = new Producto();
  // Almacena el ID del producto que vamos a editar
  id!: number;
   
  // Inyectamos los servicios necesarios para la lógica
  private productoService = inject(ProductoService);
  private ruta = inject(ActivatedRoute); // Para extraer el ID de la URL
  private enrutador = inject(Router);     // Para navegar entre páginas

  /**
   * ngOnInit se ejecuta al cargar el componente.
   * Aquí capturamos el ID y cargamos los datos del producto desde el backend.
   */
  ngOnInit() {
    // Obtenemos el ID de los parámetros de la ruta actual
    this.id = this.ruta.snapshot.params['id'];
    
    // Consultamos al servicio los datos del producto por su ID
    this.productoService.obtenerProductoPorId(this.id).subscribe({
      next: (datos) => this.producto = datos, // Si tiene éxito, llenamos nuestro objeto
      error: (err: any) => console.error('Error al obtener el producto:', err)
    });
  }

  /**
   * Se ejecuta al enviar el formulario. Llama al servicio para actualizar los datos.
   */
  onSubmit() {
    this.productoService.actualizarProducto(this.id, this.producto).subscribe({
      next: (datos) => this.irListaProductos(), // Al finalizar, regresamos a la lista
      error: (err: any) => console.error('Error al actualizar el producto:', err)
    });
  }

  /**
   * Redirección programática a la lista de productos.
   */
  private irListaProductos() {
    this.enrutador.navigate(['/productos']);
  }
}
