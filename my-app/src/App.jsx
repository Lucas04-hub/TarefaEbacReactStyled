import React, { useState } from 'react';
import CardProduto from './components/CardProduto';
import { Container, Box } from './App.styles';
import produtoCavaloImg from './assets/ProdutoCavaloEx.png';

function App() {
  const [adicionado, setAdicionado] = useState(false);

  return (
    <Container>
      <Box>
        <CardProduto
          nome="Produto Exemplo"
          preco="R$ 123,00"
          adicionado={adicionado}
          onAdicionar={() => setAdicionado(true)}
          imagem={produtoCavaloImg}
        />
      </Box>
    </Container>
  );
}

export default App;