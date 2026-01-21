import { Component, inject } from '@angular/core';
import { ProductoService } from '../producto-service';
import { FormsModule } from '@angular/forms';
import { Producto } from '../producto';
import { Router } from '@angular/router';

@Component({
  selector: 'app-agregar-producto',
  imports: [FormsModule],
  templateUrl: './agregar-producto.html',

})
export class AgregarProducto {

Producto: Producto = new Producto();

private productoService = inject(ProductoService);
private enrutador = inject(Router);

onSubmit(){
    this.agregarProducto();   
}

private agregarProducto(){
  this.productoService.agregarProducto(this.Producto).subscribe({
    next: (datos) => {
      this.irListaProductos();
    },
    error: (error:any) => {
      console.log(error);
    }
  });
}

private irListaProductos(){
  this.enrutador.navigate(['/productos']);
}
}
