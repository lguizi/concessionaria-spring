package br.com.luxmotors.concessionaria.dto;

import java.math.BigDecimal;

public class FipeDtos {
    public record FipeItem(String codigo, String nome) {}
    public record FipeValor(String marca, String modelo, String ano, BigDecimal valor) {}
}

