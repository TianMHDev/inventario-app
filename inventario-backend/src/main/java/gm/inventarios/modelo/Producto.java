package gm.inventarios.modelo;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Clase que representa la entidad Producto en la base de datos.
 * @Entity: Marca esta clase como una tabla de base de datos para JPA/Hibernate.
 * @Data: Genera automáticamente Getters, Setters, toString, hashCode y equals (Lombok).
 * @NoArgsConstructor: Genera un constructor vacío.
 * @AllArgsConstructor: Genera un constructor con todos los campos.
 */
@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Producto {
    @Id // Marca este campo como la clave primaria
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Indica que el ID es autoincremental
    Integer idProducto;
    
    String descripcion;
    Double precio;
    Integer existencia;
}
