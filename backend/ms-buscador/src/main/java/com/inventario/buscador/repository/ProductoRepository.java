package com.inventario.buscador.repository;

import com.inventario.buscador.domain.Producto;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import javax.persistence.criteria.Predicate;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Repository
public interface ProductoRepository extends JpaRepository<Producto, Long>, JpaSpecificationExecutor<Producto> {

    Optional<Producto> findBySku(String sku);

    boolean existsBySku(String sku);

    static Specification<Producto> conFiltros(String sku, String nombre, String categoria,
                                              String proveedor, String ubicacion,
                                              BigDecimal precioMin, BigDecimal precioMax,
                                              Integer stockMin, Integer stockMax) {
        return (root, query, cb) -> {
            List<Predicate> ps = new ArrayList<>();
            if (sku != null && !sku.isBlank())
                ps.add(cb.like(cb.lower(root.get("sku")), "%" + sku.toLowerCase() + "%"));
            if (nombre != null && !nombre.isBlank())
                ps.add(cb.like(cb.lower(root.get("nombre")), "%" + nombre.toLowerCase() + "%"));
            if (categoria != null && !categoria.isBlank())
                ps.add(cb.like(cb.lower(root.get("categoria")), "%" + categoria.toLowerCase() + "%"));
            if (proveedor != null && !proveedor.isBlank())
                ps.add(cb.like(cb.lower(root.get("proveedor")), "%" + proveedor.toLowerCase() + "%"));
            if (ubicacion != null && !ubicacion.isBlank())
                ps.add(cb.like(cb.lower(root.get("ubicacion")), "%" + ubicacion.toLowerCase() + "%"));
            if (precioMin != null) ps.add(cb.greaterThanOrEqualTo(root.get("precio"), precioMin));
            if (precioMax != null) ps.add(cb.lessThanOrEqualTo(root.get("precio"), precioMax));
            if (stockMin != null) ps.add(cb.greaterThanOrEqualTo(root.get("stock"), stockMin));
            if (stockMax != null) ps.add(cb.lessThanOrEqualTo(root.get("stock"), stockMax));
            return cb.and(ps.toArray(new Predicate[0]));
        };
    }
}
