package br.com.luxmotors.concessionaria.repository;

import br.com.luxmotors.concessionaria.model.Proposta;
import br.com.luxmotors.concessionaria.model.StatusProposta;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PropostaRepository extends JpaRepository<Proposta, Long> {
    List<Proposta> findByStatusOrderByCriadoEmDesc(StatusProposta status);
}

