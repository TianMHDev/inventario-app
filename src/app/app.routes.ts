import { Routes } from '@angular/router';
import { ProductoLista } from './producto-lista/producto-lista';
import { AgregarProducto } from './agregar-producto/agregar-producto';
import { EditarProducto } from './editar-producto/editar-producto';

/**
 * Definición de las rutas de la aplicación.
 * El enrutador de Angular se encarga de cambiar el componente visible según la URL.
 */
export const routes: Routes = [
    // Cuando la URL sea 'productos', cargamos el componente ProductoLista
    { path: 'productos', component: ProductoLista },

    // Ruta vacía: Redireccionamos automáticamente a 'productos' al entrar a la app
    { path: '', redirectTo: 'productos', pathMatch: 'full' },

    // Ruta para el componente de creación de nuevos productos
    { path: 'agregar-producto', component: AgregarProducto },

    { path: 'editar-producto/:id', component: EditarProducto }

    
];

