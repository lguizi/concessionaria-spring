package br.com.luxmotors.concessionaria.service;

import br.com.luxmotors.concessionaria.dto.UsuarioDtos;
import br.com.luxmotors.concessionaria.model.Role;
import br.com.luxmotors.concessionaria.model.Usuario;
import br.com.luxmotors.concessionaria.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UsuarioService {
    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;

    public List<UsuarioDtos.UsuarioResponse> listarVendedores() {
        return usuarioRepository.findAll().stream()
                .filter(usuario -> usuario.getRole() == Role.VENDEDOR)
                .map(UsuarioDtos.UsuarioResponse::from)
                .toList();
    }

    public UsuarioDtos.UsuarioResponse criarVendedor(UsuarioDtos.UsuarioRequest request) {
        usuarioRepository.findByEmail(request.email()).ifPresent(usuario -> {
            throw new IllegalStateException("Ja existe usuario com este email");
        });

        Usuario usuario = new Usuario();
        usuario.setNome(request.nome());
        usuario.setEmail(request.email());
        usuario.setSenha(passwordEncoder.encode(request.senha()));
        usuario.setRole(Role.VENDEDOR);
        return UsuarioDtos.UsuarioResponse.from(usuarioRepository.save(usuario));
    }
}
