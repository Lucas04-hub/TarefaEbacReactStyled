import styled from 'styled-components';

// Adicione isso no topo do App.jsx:
const Container = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Box = styled.div`
  background: #fff;
  padding: 32px 24px;
  border-radius: 12px;
  box-shadow: 0 6px 24px 0 rgba(0,0,0,0.12);
  min-width: 700px;
  max-width: 100%;
`;

export { Container, Box };