CREATE TABLE usuarios (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(120) NOT NULL,
    email VARCHAR(160) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL,
    role VARCHAR(30) NOT NULL
);

CREATE TABLE clientes (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(140) NOT NULL,
    telefone VARCHAR(40) NOT NULL,
    email VARCHAR(160),
    cpf VARCHAR(20),
    criado_em DATETIME NOT NULL
);

CREATE TABLE veiculos (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    marca VARCHAR(100) NOT NULL,
    modelo VARCHAR(160) NOT NULL,
    ano VARCHAR(40) NOT NULL,
    tipo VARCHAR(40) NOT NULL,
    cambio VARCHAR(40) NOT NULL,
    combustivel VARCHAR(40) NOT NULL,
    motor VARCHAR(60),
    cor VARCHAR(60),
    placa_final VARCHAR(8),
    quilometragem INT,
    valor_compra DECIMAL(14,2) NOT NULL,
    valor_venda DECIMAL(14,2) NOT NULL,
    valor_fipe DECIMAL(14,2) NOT NULL,
    custos_extras DECIMAL(14,2) NOT NULL,
    status VARCHAR(40) NOT NULL,
    opcionais VARCHAR(1200),
    descricao VARCHAR(1600),
    criado_em DATETIME NOT NULL
);

CREATE TABLE veiculo_imagens (
    veiculo_id BIGINT NOT NULL,
    url VARCHAR(900) NOT NULL,
    CONSTRAINT fk_veiculo_imagens_veiculo FOREIGN KEY (veiculo_id) REFERENCES veiculos(id) ON DELETE CASCADE
);

CREATE TABLE despesas_veiculo (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    veiculo_id BIGINT NOT NULL,
    descricao VARCHAR(180) NOT NULL,
    valor DECIMAL(14,2) NOT NULL,
    data DATE NOT NULL,
    CONSTRAINT fk_despesa_veiculo FOREIGN KEY (veiculo_id) REFERENCES veiculos(id)
);

CREATE TABLE vendas (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    veiculo_id BIGINT NOT NULL UNIQUE,
    cliente_id BIGINT NOT NULL,
    valor_final DECIMAL(14,2) NOT NULL,
    lucro_real DECIMAL(14,2) NOT NULL,
    forma_pagamento VARCHAR(40) NOT NULL,
    vendido_em DATETIME NOT NULL,
    CONSTRAINT fk_venda_veiculo FOREIGN KEY (veiculo_id) REFERENCES veiculos(id),
    CONSTRAINT fk_venda_cliente FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);

CREATE TABLE propostas (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    cliente_id BIGINT NOT NULL,
    veiculo_id BIGINT NOT NULL,
    entrada DECIMAL(14,2),
    parcelas INT,
    mensagem VARCHAR(1000),
    status VARCHAR(40) NOT NULL,
    criado_em DATETIME NOT NULL,
    CONSTRAINT fk_proposta_cliente FOREIGN KEY (cliente_id) REFERENCES clientes(id),
    CONSTRAINT fk_proposta_veiculo FOREIGN KEY (veiculo_id) REFERENCES veiculos(id)
);

