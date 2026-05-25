package br.com.luxmotors.concessionaria.controller;

import br.com.luxmotors.concessionaria.dto.FipeDtos;
import br.com.luxmotors.concessionaria.service.FipeService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/fipe")
@RequiredArgsConstructor
public class AdminFipeController {
    private final FipeService fipeService;

    @GetMapping("/marcas")
    public List<FipeDtos.FipeItem> marcas() {
        return fipeService.marcas();
    }

    @GetMapping("/marcas/{marcaCodigo}/modelos")
    public List<FipeDtos.FipeItem> modelos(@PathVariable String marcaCodigo) {
        return fipeService.modelos(marcaCodigo);
    }

    @GetMapping("/marcas/{marcaCodigo}/modelos/{modeloCodigo}/anos")
    public List<FipeDtos.FipeItem> anos(@PathVariable String marcaCodigo, @PathVariable String modeloCodigo) {
        return fipeService.anos(marcaCodigo, modeloCodigo);
    }

    @GetMapping("/marcas/{marcaCodigo}/modelos/{modeloCodigo}/anos/{anoCodigo}")
    public FipeDtos.FipeValor valor(@PathVariable String marcaCodigo, @PathVariable String modeloCodigo, @PathVariable String anoCodigo) {
        return fipeService.valor(marcaCodigo, modeloCodigo, anoCodigo);
    }
}

