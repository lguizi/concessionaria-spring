package br.com.luxmotors.concessionaria.dto;

import br.com.luxmotors.concessionaria.model.Role;
import br.com.luxmotors.concessionaria.model.Usuario;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class UsuarioDtos {
    public record UsuarioRequest(
            @NotBlank String nome,
            @Email @NotBlank String email,
            @NotBlank @Size(min = 6) String senha
    ) {}

    public record UsuarioResponse(
            Long id,
            String nome,
            String email,
            Role role
    ) {
        public static UsuarioResponse from(Usuario usuario) {
            return new UsuarioResponse(usuario.getId(), usuario.getNome(), usuario.getEmail(), usuario.getRole());
        }
    }
}
