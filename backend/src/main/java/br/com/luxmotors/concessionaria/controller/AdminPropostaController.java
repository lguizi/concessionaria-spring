package br.com.luxmotors.concessionaria.controller;

import br.com.luxmotors.concessionaria.dto.PropostaDtos;
import br.com.luxmotors.concessionaria.service.PropostaService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/proposals")
@RequiredArgsConstructor
public class AdminPropostaController {
    private final PropostaService propostaService;

    @GetMapping
    public List<PropostaDtos.PropostaResponse> list() {
        return propostaService.listar();
    }

    @PatchMapping("/{id}/status")
    public PropostaDtos.PropostaResponse updateStatus(@PathVariable Long id, @Valid @RequestBody PropostaDtos.AtualizarStatusRequest request) {
        return propostaService.atualizarStatus(id, request);
    }
}

