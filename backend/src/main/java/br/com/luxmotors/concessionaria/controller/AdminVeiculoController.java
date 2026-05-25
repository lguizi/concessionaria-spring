package br.com.luxmotors.concessionaria.controller;

import br.com.luxmotors.concessionaria.dto.VeiculoDtos;
import br.com.luxmotors.concessionaria.service.VeiculoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/vehicles")
@RequiredArgsConstructor
public class AdminVeiculoController {
    private final VeiculoService veiculoService;

    @GetMapping
    public List<VeiculoDtos.VeiculoResponse> list() {
        return veiculoService.listarAdmin();
    }

    @GetMapping("/{id}")
    public VeiculoDtos.VeiculoResponse get(@PathVariable Long id) {
        return veiculoService.buscar(id);
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public VeiculoDtos.VeiculoResponse create(@Valid @RequestBody VeiculoDtos.VeiculoRequest request) {
        return veiculoService.criar(request);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public VeiculoDtos.VeiculoResponse update(@PathVariable Long id, @Valid @RequestBody VeiculoDtos.VeiculoRequest request) {
        return veiculoService.atualizar(id, request);
    }

    @PatchMapping("/{id}/reserve")
    public VeiculoDtos.VeiculoResponse reserve(@PathVariable Long id) {
        return veiculoService.reservar(id);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public void delete(@PathVariable Long id) {
        veiculoService.remover(id);
    }
}
