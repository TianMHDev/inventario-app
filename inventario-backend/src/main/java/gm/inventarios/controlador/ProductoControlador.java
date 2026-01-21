package gm.inventarios.controlador;

import gm.inventarios.excepcion.RecursoNoEncontradoException;
import gm.inventarios.modelo.Producto;
import gm.inventarios.servicio.ProductoServicio;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Controlador REST para manejar las peticiones HTTP de productos.
 * @RestController: Define que esta clase es un controlador REST.
 * @RequestMapping: Prefijo para todas las rutas de este controlador.
 * @CrossOrigin: Permite que el frontend de Angular (puerto 4200) se comunique con este backend.
 */
@RestController
@RequestMapping("inventario-app")
@CrossOrigin(value = "http://localhost:4200")
public class ProductoControlador {

    private static final Logger logger = LoggerFactory.getLogger(ProductoControlador.class);

    @Autowired
    private ProductoServicio productoServicio;

    /**
     * Endpoint para obtener todos los productos.
     * URL: http://localhost:8081/inventario-app/productos
     */
    @GetMapping("/productos")
    public List<Producto> obtenerProductos() {
        List<Producto> productos = this.productoServicio.listarProductos();
        logger.info("Productos obtenidos con éxito");
        return productos;
    }

    /**
     * Endpoint para recibir y guardar un nuevo producto (POST).
     * @RequestBody: Deserializa el JSON recibido en un objeto Producto.
     */
    @PostMapping("/productos")
    public Producto guardarProducto(@RequestBody Producto producto) {
        logger.info("Producto a agregar: " + producto);
        return this.productoServicio.guardarProducto(producto);
    }

    /**
     * Endpoint para buscar un producto por ID.
     * @PathVariable: Extrae el ID de la URL.
     */
    @GetMapping("/productos/{id}")
    public ResponseEntity<Producto> obtenerProductoPorId(@PathVariable Integer id) {
        Producto producto = this.productoServicio.buscarProductoPorId(id);
        if (producto != null) {
            return ResponseEntity.ok(producto);
        } else {
            throw new RecursoNoEncontradoException("No se encontró el producto con id: " + id);
        }
    }

    /**
     * Endpoint para actualizar un producto existente (PUT).
     */
    @PutMapping("/productos/{id}")
    public ResponseEntity<Producto> actualizarProducto(
            @PathVariable Integer id,
            @RequestBody Producto productoObtenido) {
        
        Producto producto = this.productoServicio.buscarProductoPorId(id);
        if (producto == null) {
            throw new RecursoNoEncontradoException("No se encontró el producto con id: " + id);
        }

        // Actualizamos los campos necesarios
        producto.setDescripcion(productoObtenido.getDescripcion());
        producto.setPrecio(productoObtenido.getPrecio());
        producto.setExistencia(productoObtenido.getExistencia());
        
        this.productoServicio.guardarProducto(producto);
        return ResponseEntity.ok(producto);
    }

    /**
     * Endpoint para eliminar un producto (DELETE).
     */
    @DeleteMapping("/productos/{id}")
    public ResponseEntity<Map<String, Boolean>> eliminarProducto(@PathVariable Integer id) {
        Producto producto = this.productoServicio.buscarProductoPorId(id);
        if (producto == null) {
            throw new RecursoNoEncontradoException("Producto no encontrado con id: " + id);
        }
        
        this.productoServicio.eliminarProductoPorId(id);
        
        // Retornamos una respuesta JSON indicando que se eliminó correctamente
        Map<String, Boolean> respuesta = new HashMap<>();
        respuesta.put("eliminado", true);
        return ResponseEntity.ok(respuesta);
    }
}
