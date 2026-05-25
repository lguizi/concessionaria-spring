package br.com.luxmotors.concessionaria.controller;

import br.com.luxmotors.concessionaria.dto.VendaDtos;
import br.com.luxmotors.concessionaria.service.VendaService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/sales")
@RequiredArgsConstructor
public class AdminVendaController {
    private final VendaService vendaService;

    @GetMapping
    public List<VendaDtos.VendaResponse> list() {
        return vendaService.listar();
    }

    @GetMapping("/pending")
    @PreAuthorize("hasRole('ADMIN')")
    public List<VendaDtos.VendaResponse> pending() {
        return vendaService.listarPendentes();
    }

    @PostMapping
    public VendaDtos.VendaResponse sell(@Valid @RequestBody VendaDtos.VendaRequest request) {
        return vendaService.vender(request);
    }

    @PatchMapping("/{id}/approve")
    @PreAuthorize("hasRole('ADMIN')")
    public VendaDtos.VendaResponse approve(@PathVariable Long id) {
        return vendaService.aprovar(id);
    }

    @PatchMapping("/{id}/reject")
    @PreAuthorize("hasRole('ADMIN')")
    public VendaDtos.VendaResponse reject(@PathVariable Long id) {
        return vendaService.reprovar(id);
    }
}
