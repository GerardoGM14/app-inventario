package com.inventario.operador.controller;

import com.inventario.operador.dto.AjusteRequest;
import com.inventario.operador.dto.OperacionRequest;
import com.inventario.operador.dto.OperacionResponse;
import com.inventario.operador.service.OperacionService;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;

@RestController
@RequestMapping("/api/operador/operaciones")
public class OperacionController {

    private final OperacionService service;

    public OperacionController(OperacionService service) {
        this.service = service;
    }

    @PostMapping("/entrada")
    public OperacionResponse entrada(@Valid @RequestBody OperacionRequest req) {
        return service.registrarEntrada(req);
    }

    @PostMapping("/salida")
    public OperacionResponse salida(@Valid @RequestBody OperacionRequest req) {
        return service.registrarSalida(req);
    }

    @PostMapping("/ajuste")
    public OperacionResponse ajuste(@Valid @RequestBody AjusteRequest req) {
        return service.registrarAjuste(req);
    }

    @PostMapping("/transferencia")
    public OperacionResponse transferencia(@RequestParam Long productoId,
                                           @RequestParam Integer cantidad,
                                           @RequestParam String origen,
                                           @RequestParam String destino) {
        return service.transferir(productoId, cantidad, origen, destino);
    }
}
