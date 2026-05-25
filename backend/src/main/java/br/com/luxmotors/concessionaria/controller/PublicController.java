package br.com.luxmotors.concessionaria.controller;

import br.com.luxmotors.concessionaria.dto.PropostaDtos;
import br.com.luxmotors.concessionaria.dto.VeiculoDtos;
import br.com.luxmotors.concessionaria.service.PropostaService;
import br.com.luxmotors.concessionaria.service.VeiculoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/public")
@RequiredArgsConstructor
public class PublicController {
    private final VeiculoService veiculoService;
    private final PropostaService propostaService;

    @GetMapping("/vehicles")
    public List<VeiculoDtos.VeiculoResponse> vehicles() {
        return veiculoService.listarPublico();
    }

    @GetMapping("/vehicles/{id}")
    public VeiculoDtos.VeiculoResponse vehicle(@PathVariable Long id) {
        return veiculoService.buscar(id);
    }

    @PostMapping("/proposals")
    public PropostaDtos.PropostaResponse proposal(@Valid @RequestBody PropostaDtos.PropostaRequest request) {
        return propostaService.criar(request);
    }
}

