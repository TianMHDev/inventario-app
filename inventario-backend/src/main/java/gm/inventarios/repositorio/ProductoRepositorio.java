package gm.inventarios.repositorio;

import gm.inventarios.modelo.Producto;
import org.springframework.data.jpa.repository.JpaRepository;

/**
 * Interface que se encarga de las operaciones básicas con la base de datos (CRUD).
 * Al extender de JpaRepository, Spring Data JPA nos provee automáticamente de métodos
 * como save(), findAll(), findById(), delete(), etc.
 */
public interface ProductoRepositorio extends JpaRepository<Producto, Integer> {
}
