import React from 'react';
import { Card, Nome, Preco, Botao, Imagem } from './CardProduto.styles';

const CardProduto = ({ nome, preco, adicionado, onAdicionar, imagem }) => (
  <Card>
    {imagem && <Imagem src={imagem} alt={nome} />}
    <Nome>{nome}</Nome>
    <Preco>{preco}</Preco>
    <Botao $adicionado={adicionado} onClick={onAdicionar}>
      {adicionado ? 'Adicionado' : 'Adicionar ao carrinho'}
    </Botao>
  </Card>
);

export default CardProduto;