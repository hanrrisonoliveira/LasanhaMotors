import { useEffect, useState } from 'react';
import CartaoVeiculo from './CartaoVeiculo';

type Veiculo = {
  id: number;
  marca: string;
  modelo: string;
  preco: number;
  vendido: boolean;
}

function App() {
  const loja = 'LasanhaMotors';

  const [veiculos, setVeiculos] = useState<Veiculo[]>([]);
  // useState: memória | Guardar um dado que aparece na tela | guarda a lista de veículos que vem da API
  // veiculos: o valor atual
  // setVeiculos: a função que troca o valor
  // [] no final: o valor inicial, uma lista vazia

  async function carregar() {
    const resposta = await fetch('http://localhost:3000/veiculos');
    setVeiculos(await resposta.json());
  }

  async function vender(id: number) {
    await fetch(`http://localhost:3000/veiculos/${id}/venda`, { method: 'POST' });
    await carregar();
  }

  useEffect(() => {
    carregar();
  }, []);
  
  //useEffect: Ação | Executa uma ação quando a tela é carregada | vai buscar os dados da API e atualizar a tela com os dados recebidos
  //, [] no final: só executa a ação uma vez, quando a tela é carregada

  return (
    <main>
      <h1>{loja}</h1>
      <p>Carros, motos e caminhões</p>
      {veiculos.map((veiculo) => (
        <CartaoVeiculo
          key={veiculo.id}
          marca={veiculo.marca}
          modelo={veiculo.modelo}
          preco={veiculo.preco}
          vendido={veiculo.vendido}
          aoVender={() => vender(veiculo.id)}
        />
      ))}
    </main>
  );
}

export default App;