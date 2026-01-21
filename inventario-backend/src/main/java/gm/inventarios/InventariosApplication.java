package gm.inventarios;

import gm.inventarios.modelo.Producto;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class InventariosApplication {

	public static void main(String[] args) {
		SpringApplication.run(InventariosApplication.class, args);

        var producto = new Producto();
        producto.setDescripcion("Camisa M");
        producto.setPrecio(300.0);
        producto.setExistencia(12);

        System.out.println(producto);
	}

}
