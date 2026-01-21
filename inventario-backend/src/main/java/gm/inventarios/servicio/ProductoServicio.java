package gm.inventarios.servicio;

import gm.inventarios.modelo.Producto;
import gm.inventarios.repositorio.ProductoRepositorio;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Clase que implementa la lógica de negocio de la aplicación.
 * @Service: Indica a Spring que esta clase es un servicio administrado por el contenedor.
 */
@Service
public class ProductoServicio implements IProductoServicio {

    // Inyectamos el repositorio para comunicarnos con la BD
    @Autowired
    private ProductoRepositorio productoRepositorio;

    /**
     * Retorna todos los productos almacenados.
     */
    @Override
    public List<Producto> listarProductos() {
        return this.productoRepositorio.findAll();
    }

    /**
     * Busca un producto por su ID. Retorna null si no lo encuentra.
     */
    @Override
    public Producto buscarProductoPorId(Integer idProducto) {
        return this.productoRepositorio.findById(idProducto).orElse(null);
    }

    /**
     * Guarda o actualiza un producto en la base de datos.
     */
    @Override
    public Producto guardarProducto(Producto producto) {
        return this.productoRepositorio.save(producto);
    }

    /**
     * Elimina un producto por su ID físico.
     */
    @Override
    public void eliminarProductoPorId(Integer idProducto) {
        this.productoRepositorio.deleteById(idProducto);
    }
}
