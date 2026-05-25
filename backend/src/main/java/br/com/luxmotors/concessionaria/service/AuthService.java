package br.com.luxmotors.concessionaria.service;

import br.com.luxmotors.concessionaria.dto.AuthDtos;
import br.com.luxmotors.concessionaria.model.Usuario;
import br.com.luxmotors.concessionaria.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public AuthDtos.AuthResponse login(AuthDtos.LoginRequest request) {
        var authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.email(), request.senha())
        );
        Usuario usuario = (Usuario) authentication.getPrincipal();
        String token = jwtService.generateToken(usuario, Map.of("role", usuario.getRole().name(), "name", usuario.getNome()));
        return new AuthDtos.AuthResponse(token, usuario.getNome(), usuario.getEmail(), usuario.getRole().name());
    }
}

