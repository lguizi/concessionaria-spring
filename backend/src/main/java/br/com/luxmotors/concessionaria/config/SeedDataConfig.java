package br.com.luxmotors.concessionaria.config;

import br.com.luxmotors.concessionaria.model.*;
import br.com.luxmotors.concessionaria.repository.UsuarioRepository;
import br.com.luxmotors.concessionaria.repository.VeiculoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.util.List;

@Configuration
@RequiredArgsConstructor
public class SeedDataConfig {
    private final PasswordEncoder passwordEncoder;

    @Bean
    CommandLineRunner seed(UsuarioRepository usuarios, VeiculoRepository veiculos) {
        return args -> {
            if (!usuarios.existsByEmail("admin@luxmotors.com")) {
                Usuario admin = new Usuario();
                admin.setNome("Administrador");
                admin.setEmail("admin@luxmotors.com");
                admin.setSenha(passwordEncoder.encode("admin123"));
                admin.setRole(Role.ADMIN);
                usuarios.save(admin);
            }

            if (veiculos.count() == 0) {
                veiculos.save(demo("BMW", "320i M Sport", "2023", TipoVeiculo.SEDAN, "Preto Safira", 18400,
                        new BigDecimal("218000"), new BigDecimal("248900"), new BigDecimal("239400"), "2.0 Turbo",
                        "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80"));
                veiculos.save(demo("Jeep", "Compass Limited", "2022", TipoVeiculo.SUV, "Cinza Granite", 32100,
                        new BigDecimal("142000"), new BigDecimal("166900"), new BigDecimal("158800"), "1.3 Turbo",
                        "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80"));
                veiculos.save(demo("Honda", "Civic Touring", "2021", TipoVeiculo.SEDAN, "Branco Perolizado", 41000,
                        new BigDecimal("128000"), new BigDecimal("149900"), new BigDecimal("145200"), "1.5 Turbo",
                        "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=1200&q=80"));
            }
        };
    }

    private Veiculo demo(String marca, String modelo, String ano, TipoVeiculo tipo, String cor, int km,
                         BigDecimal compra, BigDecimal venda, BigDecimal fipe, String motor, String imagem) {
        Veiculo v = new Veiculo();
        v.setMarca(marca);
        v.setModelo(modelo);
        v.setAno(ano);
        v.setTipo(tipo);
        v.setCor(cor);
        v.setQuilometragem(km);
        v.setValorCompra(compra);
        v.setValorVenda(venda);
        v.setValorFipe(fipe);
        v.setCustosExtras(new BigDecimal("2800"));
        v.setMotor(motor);
        v.setCambio(Cambio.AUTOMATICO);
        v.setCombustivel(Combustivel.FLEX);
        v.setPlacaFinal("7");
        v.setStatus(StatusVeiculo.DISPONIVEL);
        v.setOpcionais("Multimidia, bancos em couro, camera de re, piloto automatico, sensores de estacionamento");
        v.setDescricao("Unico dono, laudo cautelar aprovado, revisoes em dia e pronta entrega.");
        v.setImagens(List.of(
                imagem,
                "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80"
        ));
        return v;
    }
}

