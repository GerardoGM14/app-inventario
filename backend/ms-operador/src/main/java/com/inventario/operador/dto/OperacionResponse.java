package com.inventario.operador.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class OperacionResponse {
    private String tipoOperacion;
    private Long productoId;
    private String sku;
    private String nombreProducto;
    private Integer cantidad;
    private Integer stockAnterior;
    private Integer stockNuevo;
    private String referencia;
    private String observacion;
    private Instant fecha;
}
