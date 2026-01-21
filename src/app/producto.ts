/**
 * Clase que representa el modelo de un Producto en el sistema.
 * Define la estructura de datos que esperamos recibir del backend.
 */
export class Producto {
    idProducto!: number; // Identificador único del producto (generado por la BD)
    descripcion!: string; // Nombre o descripción del producto
    precio!: number;      // Precio unitario del producto
    existencia!: number;  // Cantidad disponible en inventario
}

