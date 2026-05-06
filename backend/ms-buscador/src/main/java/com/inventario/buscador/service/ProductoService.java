package com.inventario.buscador.service;

import com.inventario.buscador.domain.Producto;
import com.inventario.buscador.exception.ProductoNoEncontradoException;
import com.inventario.buscador.exception.SkuDuplicadoException;
import com.inventario.buscador.exception.StockInsuficienteException;
import com.inventario.buscador.repository.ProductoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class ProductoService {

    private final ProductoRepository repo;

    public ProductoService(ProductoRepository repo) {
        this.repo = repo;
    }

    @Transactional(readOnly = true)
    public List<Producto> buscar(String sku, String nombre, String categoria, String proveedor,
                                 String ubicacion, BigDecimal precioMin, BigDecimal precioMax,
                                 Integer stockMin, Integer stockMax) {
        return repo.findAll(ProductoRepository.conFiltros(sku, nombre, categoria, proveedor,
                ubicacion, precioMin, precioMax, stockMin, stockMax));
    }

    @Transactional(readOnly = true)
    public Producto obtenerPorId(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new ProductoNoEncontradoException("Producto con id " + id + " no encontrado"));
    }

    @Transactional(readOnly = true)
    public Producto obtenerPorSku(String sku) {
        return repo.findBySku(sku)
                .orElseThrow(() -> new ProductoNoEncontradoException("Producto con sku " + sku + " no encontrado"));
    }

    @Transactional
    public Producto crear(Producto p) {
        if (repo.existsBySku(p.getSku())) {
            throw new SkuDuplicadoException("Ya existe un producto con sku " + p.getSku());
        }
        p.setId(null);
        return repo.save(p);
    }

    @Transactional
    public Producto actualizar(Long id, Producto datos) {
        Producto actual = obtenerPorId(id);
        if (!actual.getSku().equals(datos.getSku()) && repo.existsBySku(datos.getSku())) {
            throw new SkuDuplicadoException("Ya existe un producto con sku " + datos.getSku());
        }
        actual.setSku(datos.getSku());
        actual.setNombre(datos.getNombre());
        actual.setDescripcion(datos.getDescripcion());
        actual.setCategoria(datos.getCategoria());
        actual.setPrecio(datos.getPrecio());
        actual.setStock(datos.getStock());
        actual.setProveedor(datos.getProveedor());
        actual.setUbicacion(datos.getUbicacion());
        return repo.save(actual);
    }

    @Transactional
    public void eliminar(Long id) {
        Producto p = obtenerPorId(id);
        repo.delete(p);
    }

    @Transactional
    public Producto ajustarStock(Long id, int delta) {
        Producto p = obtenerPorId(id);
        int nuevo = p.getStock() + delta;
        if (nuevo < 0) {
            throw new StockInsuficienteException("Stock insuficiente para producto " + p.getSku()
                    + ". Stock actual: " + p.getStock() + ", solicitado: " + Math.abs(delta));
        }
        p.setStock(nuevo);
        return repo.save(p);
    }

    @Transactional
    public Producto fijarStock(Long id, int valor) {
        if (valor < 0) {
            throw new IllegalArgumentException("El stock no puede ser negativo");
        }
        Producto p = obtenerPorId(id);
        p.setStock(valor);
        return repo.save(p);
    }
}
