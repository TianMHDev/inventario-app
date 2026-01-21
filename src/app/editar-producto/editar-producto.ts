import { Component, inject } from '@angular/core';
import { Producto } from '../producto';
import { ProductoService } from '../producto-service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-editar-producto',
  imports: [FormsModule],
  templateUrl: './editar-producto.html',
})
export class EditarProducto {
  
  producto: Producto = new Producto();

  id!:number;
   
  private productoService = inject(ProductoService);

  private ruta = inject(ActivatedRoute);

  private enrutador = inject(Router);

  ngOnInit(){
    this.id = this.ruta.snapshot.params['id'];
    this.productoService.obtenerProductoPorId(this.id).subscribe({
      next: (datos) => this.producto = datos,
      error: (err: any) => console.error('Error al obtener el producto:', err)
    });
  }
  onSubmit(){
    this.productoService.actualizarProducto(this.id, this.producto).subscribe({
      next: (datos) => 
        this.irListaProductos(),
      error: (err: any) => console.error('Error al actualizar el producto:', err)
    });
  }

  private irListaProductos(){
    this.enrutador.navigate(['/productos']);
  }
}
