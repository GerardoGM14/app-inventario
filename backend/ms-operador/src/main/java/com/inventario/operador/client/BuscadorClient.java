package com.inventario.operador.client;

import com.inventario.operador.dto.ProductoDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@FeignClient(name = "ms-buscador")
public interface BuscadorClient {

    @GetMapping("/api/buscador/productos/{id}")
    ProductoDTO obtenerPorId(@PathVariable("id") Long id);

    @GetMapping("/api/buscador/productos/sku/{sku}")
    ProductoDTO obtenerPorSku(@PathVariable("sku") String sku);

    @PatchMapping("/api/buscador/productos/{id}/stock/ajustar")
    ProductoDTO ajustarStock(@PathVariable("id") Long id, @RequestBody Map<String, Integer> body);

    @PatchMapping("/api/buscador/productos/{id}/stock/fijar")
    ProductoDTO fijarStock(@PathVariable("id") Long id, @RequestBody Map<String, Integer> body);
}
