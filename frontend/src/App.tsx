import { useEffect, useState } from 'react';
import CartaoVeiculo from './CartaoVeiculo';
import FormularioVeiculo from './FormularioVeiculo';

type Veiculo = {
  id: number;
  marca: string;
  modelo: string;
  preco: number;
  vendido: boolean;
  revisao: number;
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
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="mb-6 text-3xl font-bold">{loja}</h1>
      <FormularioVeiculo aoCadastrar={carregar} />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {veiculos.map((veiculo) => (
        <CartaoVeiculo
          key={veiculo.id}
          marca={veiculo.marca}
          modelo={veiculo.modelo}
          preco={veiculo.preco}
          vendido={veiculo.vendido}
          aoVender={() => vender(veiculo.id)}
          revisao={veiculo.revisao}
        />
      ))}
      </div>
    </main>
  );
}

export default App;