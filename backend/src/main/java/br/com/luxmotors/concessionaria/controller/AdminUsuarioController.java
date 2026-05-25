package br.com.luxmotors.concessionaria.controller;

import br.com.luxmotors.concessionaria.dto.UsuarioDtos;
import br.com.luxmotors.concessionaria.service.UsuarioService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/users")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminUsuarioController {
    private final UsuarioService usuarioService;

    @GetMapping("/sellers")
    public List<UsuarioDtos.UsuarioResponse> sellers() {
        return usuarioService.listarVendedores();
    }

    @PostMapping("/sellers")
    public UsuarioDtos.UsuarioResponse createSeller(@Valid @RequestBody UsuarioDtos.UsuarioRequest request) {
        return usuarioService.criarVendedor(request);
    }
}
