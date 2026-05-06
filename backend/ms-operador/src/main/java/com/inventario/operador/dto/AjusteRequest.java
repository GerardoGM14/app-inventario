package com.inventario.operador.dto;

import lombok.Data;

import javax.validation.constraints.NotNull;
import javax.validation.constraints.PositiveOrZero;

@Data
public class AjusteRequest {

    @NotNull(message = "productoId es obligatorio")
    private Long productoId;

    @NotNull(message = "stockReal es obligatorio")
    @PositiveOrZero(message = "stockReal no puede ser negativo")
    private Integer stockReal;

    private String motivo;
}
