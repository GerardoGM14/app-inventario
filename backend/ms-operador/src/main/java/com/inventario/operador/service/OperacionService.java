package com.inventario.operador.service;

import com.inventario.operador.client.BuscadorClient;
import com.inventario.operador.dto.AjusteRequest;
import com.inventario.operador.dto.OperacionRequest;
import com.inventario.operador.dto.OperacionResponse;
import com.inventario.operador.dto.ProductoDTO;
import com.inventario.operador.exception.OperacionInvalidaException;
import com.inventario.operador.exception.ProductoNoEncontradoException;
import feign.FeignException;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.Map;

@Service
public class OperacionService {

    private final BuscadorClient buscador;

    public OperacionService(BuscadorClient buscador) {
        this.buscador = buscador;
    }

    public OperacionResponse registrarEntrada(OperacionRequest req) {
        ProductoDTO producto = obtenerProducto(req.getProductoId());
        Integer stockAnterior = producto.getStock();

        ProductoDTO actualizado = buscador.ajustarStock(producto.getId(),
                Map.of("delta", req.getCantidad()));

        return OperacionResponse.builder()
                .tipoOperacion("ENTRADA")
                .productoId(actualizado.getId())
                .sku(actualizado.getSku())
                .nombreProducto(actualizado.getNombre())
                .cantidad(req.getCantidad())
                .stockAnterior(stockAnterior)
                .stockNuevo(actualizado.getStock())
                .referencia(req.getReferencia())
                .observacion(req.getObservacion())
                .fecha(Instant.now())
                .build();
    }

    public OperacionResponse registrarSalida(OperacionRequest req) {
        ProductoDTO producto = obtenerProducto(req.getProductoId());
        if (producto.getStock() < req.getCantidad()) {
            throw new OperacionInvalidaException("Stock insuficiente. Disponible: "
                    + producto.getStock() + ", solicitado: " + req.getCantidad());
        }
        Integer stockAnterior = producto.getStock();

        ProductoDTO actualizado = buscador.ajustarStock(producto.getId(),
                Map.of("delta", -req.getCantidad()));

        return OperacionResponse.builder()
                .tipoOperacion("SALIDA")
                .productoId(actualizado.getId())
                .sku(actualizado.getSku())
                .nombreProducto(actualizado.getNombre())
                .cantidad(req.getCantidad())
                .stockAnterior(stockAnterior)
                .stockNuevo(actualizado.getStock())
                .referencia(req.getReferencia())
                .observacion(req.getObservacion())
                .fecha(Instant.now())
                .build();
    }

    public OperacionResponse registrarAjuste(AjusteRequest req) {
        ProductoDTO producto = obtenerProducto(req.getProductoId());
        Integer stockAnterior = producto.getStock();
        int diferencia = req.getStockReal() - stockAnterior;

        ProductoDTO actualizado = buscador.fijarStock(producto.getId(),
                Map.of("valor", req.getStockReal()));

        return OperacionResponse.builder()
                .tipoOperacion("AJUSTE")
                .productoId(actualizado.getId())
                .sku(actualizado.getSku())
                .nombreProducto(actualizado.getNombre())
                .cantidad(diferencia)
                .stockAnterior(stockAnterior)
                .stockNuevo(actualizado.getStock())
                .observacion(req.getMotivo())
                .fecha(Instant.now())
                .build();
    }

    public OperacionResponse transferir(Long productoId, Integer cantidad, String origen, String destino) {
        if (cantidad == null || cantidad <= 0) {
            throw new OperacionInvalidaException("La cantidad debe ser mayor a 0");
        }
        ProductoDTO producto = obtenerProducto(productoId);
        if (producto.getStock() < cantidad) {
            throw new OperacionInvalidaException("Stock insuficiente para transferir. Disponible: "
                    + producto.getStock());
        }
        return OperacionResponse.builder()
                .tipoOperacion("TRANSFERENCIA")
                .productoId(producto.getId())
                .sku(producto.getSku())
                .nombreProducto(producto.getNombre())
                .cantidad(cantidad)
                .stockAnterior(producto.getStock())
                .stockNuevo(producto.getStock())
                .observacion("De " + origen + " a " + destino)
                .fecha(Instant.now())
                .build();
    }

    private ProductoDTO obtenerProducto(Long id) {
        try {
            ProductoDTO p = buscador.obtenerPorId(id);
            if (p == null) {
                throw new ProductoNoEncontradoException("Producto con id " + id + " no existe");
            }
            return p;
        } catch (FeignException.NotFound e) {
            throw new ProductoNoEncontradoException("Producto con id " + id + " no existe");
        }
    }
}
