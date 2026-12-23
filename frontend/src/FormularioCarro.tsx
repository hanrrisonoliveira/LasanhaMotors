import { useState } from 'react';

type Props = {
  aoCadastrar: () => void;
};

const estiloCampo = 'mt-1 w-full rounded-md border border-gray-400 px-3 py-2';

function FormularioCarro({ aoCadastrar }: Props) {
  const [marca, setMarca] = useState('');
  const [preco, setPreco] = useState('');
  const [modelo, setModelo] = useState('');
  const [portas, setPortas] = useState('');

  async function enviar() {
    const resposta = await fetch('http://localhost:3000/veiculos/carros', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        marca,
        preco: Number(preco), //O campo sempre devolve texto, e a API exige número
        modelo,
        portas: Number(portas),
      }),
    });

    if (!resposta.ok) {
      alert('Não foi possível cadastrar. Confira os dados.');
      return;
    }

    aoCadastrar();
  }

  return (
    <form
      onSubmit={(evento) => {
        evento.preventDefault(); //impede o navegador de recarregar a página ao enviar
        enviar();
      }}
      className="mb-6 grid gap-4 rounded-lg bg-white p-5 sm:grid-cols-2"
    >
      <label>
        Marca
        <input
          value={marca}
          onChange={(evento) => setMarca(evento.target.value)}
          className={estiloCampo}
        />
      </label>

      <label>
        Preço
        <input
          type="number"
          value={preco}
          onChange={(evento) => setPreco(evento.target.value)}
          className={estiloCampo}
        />
      </label>

      <label>
        Modelo
        <input
          type="text"
          value={modelo}
          onChange={(evento) => setModelo(evento.target.value)}
          className={estiloCampo}
        />
      </label>

      <label>
        Portas
        <input
          type="number"
          value={portas}
          onChange={(evento) => setPortas(evento.target.value)}
          className={estiloCampo}
        />
      </label>

      <button className="rounded-md bg-red-700 px-4 py-2 font-semibold text-white hover:bg-red-800 sm:col-span-2">
        Cadastrar carro
      </button>
    </form>
  );
}

export default FormularioCarro;