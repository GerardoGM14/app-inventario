package com.inventario.buscador.controller;

import com.inventario.buscador.domain.Producto;
import com.inventario.buscador.service.ProductoService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.math.BigDecimal;
import java.net.URI;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/buscador/productos")
public class ProductoController {

    private final ProductoService service;

    public ProductoController(ProductoService service) {
        this.service = service;
    }

    @GetMapping
    public List<Producto> buscar(@RequestParam(required = false) String sku,
                                 @RequestParam(required = false) String nombre,
                                 @RequestParam(required = false) String categoria,
                                 @RequestParam(required = false) String proveedor,
                                 @RequestParam(required = false) String ubicacion,
                                 @RequestParam(required = false) BigDecimal precioMin,
                                 @RequestParam(required = false) BigDecimal precioMax,
                                 @RequestParam(required = false) Integer stockMin,
                                 @RequestParam(required = false) Integer stockMax) {
        return service.buscar(sku, nombre, categoria, proveedor, ubicacion,
                precioMin, precioMax, stockMin, stockMax);
    }

    @GetMapping("/{id}")
    public Producto obtener(@PathVariable Long id) {
        return service.obtenerPorId(id);
    }

    @GetMapping("/sku/{sku}")
    public Producto obtenerPorSku(@PathVariable String sku) {
        return service.obtenerPorSku(sku);
    }

    @PostMapping
    public ResponseEntity<Producto> crear(@Valid @RequestBody Producto producto) {
        Producto creado = service.crear(producto);
        return ResponseEntity.created(URI.create("/api/buscador/productos/" + creado.getId())).body(creado);
    }

    @PutMapping("/{id}")
    public Producto actualizar(@PathVariable Long id, @Valid @RequestBody Producto producto) {
        return service.actualizar(id, producto);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void eliminar(@PathVariable Long id) {
        service.eliminar(id);
    }

    @PatchMapping("/{id}/stock/ajustar")
    public Producto ajustarStock(@PathVariable Long id, @RequestBody Map<String, Integer> body) {
        Integer delta = body.get("delta");
        if (delta == null) throw new IllegalArgumentException("Falta el campo 'delta'");
        return service.ajustarStock(id, delta);
    }

    @PatchMapping("/{id}/stock/fijar")
    public Producto fijarStock(@PathVariable Long id, @RequestBody Map<String, Integer> body) {
        Integer valor = body.get("valor");
        if (valor == null) throw new IllegalArgumentException("Falta el campo 'valor'");
        return service.fijarStock(id, valor);
    }
}
