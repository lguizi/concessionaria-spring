package br.com.luxmotors.concessionaria.service;

import br.com.luxmotors.concessionaria.dto.FipeDtos;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class FipeService {
    private static final String BASE_URL = "https://parallelum.com.br/fipe/api/v1/carros";
    private final ObjectMapper objectMapper;
    private final HttpClient httpClient = HttpClient.newHttpClient();

    public List<FipeDtos.FipeItem> marcas() {
        return itens("/marcas");
    }

    public List<FipeDtos.FipeItem> modelos(String marcaCodigo) {
        try {
            JsonNode root = objectMapper.readTree(get("/marcas/" + marcaCodigo + "/modelos"));
            return toItens(root.path("modelos"));
        } catch (Exception e) {
            throw new IllegalStateException("Falha ao buscar modelos FIPE", e);
        }
    }

    public List<FipeDtos.FipeItem> anos(String marcaCodigo, String modeloCodigo) {
        return itens("/marcas/" + marcaCodigo + "/modelos/" + modeloCodigo + "/anos");
    }

    public FipeDtos.FipeValor valor(String marcaCodigo, String modeloCodigo, String anoCodigo) {
        try {
            JsonNode root = objectMapper.readTree(get("/marcas/" + marcaCodigo + "/modelos/" + modeloCodigo + "/anos/" + anoCodigo));
            return new FipeDtos.FipeValor(
                    root.path("Marca").asText(),
                    root.path("Modelo").asText(),
                    root.path("AnoModelo").asText(),
                    parseMoeda(root.path("Valor").asText())
            );
        } catch (Exception e) {
            throw new IllegalStateException("Falha ao buscar valor FIPE", e);
        }
    }

    private List<FipeDtos.FipeItem> itens(String endpoint) {
        try {
            return toItens(objectMapper.readTree(get(endpoint)));
        } catch (Exception e) {
            throw new IllegalStateException("Falha ao buscar dados FIPE", e);
        }
    }

    private List<FipeDtos.FipeItem> toItens(JsonNode node) {
        List<FipeDtos.FipeItem> itens = new ArrayList<>();
        node.forEach(item -> itens.add(new FipeDtos.FipeItem(item.path("codigo").asText(), item.path("nome").asText())));
        return itens;
    }

    private String get(String endpoint) throws Exception {
        HttpRequest request = HttpRequest.newBuilder(URI.create(BASE_URL + endpoint)).GET().build();
        return httpClient.send(request, HttpResponse.BodyHandlers.ofString()).body();
    }

    private BigDecimal parseMoeda(String value) {
        String normalized = value.replace("R$", "").replace(".", "").replace(",", ".").trim();
        return new BigDecimal(normalized);
    }
}

