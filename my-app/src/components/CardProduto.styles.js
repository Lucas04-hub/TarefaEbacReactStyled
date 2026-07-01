import styled from 'styled-components';

export const Card = styled.div`
  border: 1px solid #e3e3e3;
  padding: 16px;
  border-radius: 8px;
  text-align: center;
  margin: 16px;
`;

export const Nome = styled.h2`
  font-size: 1.2rem;
  margin-bottom: 8px;
`;

export const Preco = styled.p`
  color: #888;
  margin-bottom: 12px;
`;

export const Botao = styled.button`
  background: ${props => props.$adicionado ? '#198754' : '#6c757d'};
  color: #fff;
  border: none;
  padding: 10px 16px;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.3s;
`;

export const Imagem = styled.img`
  width: 220px;
  height: 150px;
  display: block;
  margin: 0 auto 14px;
  border-radius: 8px;
  object-fit: cover;
`;