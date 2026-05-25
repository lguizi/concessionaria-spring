ALTER TABLE vendas
    ADD COLUMN status VARCHAR(40) NOT NULL DEFAULT 'APROVADA',
    ADD COLUMN vendedor_id BIGINT NULL,
    ADD COLUMN aprovado_por_id BIGINT NULL,
    ADD COLUMN aprovado_em DATETIME NULL;

UPDATE vendas SET aprovado_em = vendido_em WHERE status = 'APROVADA';

ALTER TABLE vendas ADD INDEX idx_vendas_veiculo_id (veiculo_id);
ALTER TABLE vendas DROP INDEX veiculo_id;

ALTER TABLE vendas
    ADD CONSTRAINT fk_venda_vendedor FOREIGN KEY (vendedor_id) REFERENCES usuarios(id),
    ADD CONSTRAINT fk_venda_aprovado_por FOREIGN KEY (aprovado_por_id) REFERENCES usuarios(id);
