import { useState } from 'react';

type Props = {
  aoCadastrar: () => void;
};

const estiloCampo = 'mt-1 w-full rounded-md border border-gray-400 px-3 py-2';

function FormularioVeiculo({ aoCadastrar }: Props) {
  const [tipo, setTipo] = useState('carros');
  const [marca, setMarca] = useState('');
  const [preco, setPreco] = useState('');
  const [modelo, setModelo] = useState('');
  const [especifico, setEspecifico] = useState(''); //portas, cilindradas ou eixos

  //rotulo aparece na tela, campo é o nome que a API espera
  let rotulo = 'Portas';
  let campo = 'portas';
  if (tipo === 'motos') {
    rotulo = 'Cilindradas';
    campo = 'cilindradas';
  }
  if (tipo === 'caminhoes') {
    rotulo = 'Eixos';
    campo = 'eixos';
  }

  async function enviar() {
    const resposta = await fetch(`http://localhost:3000/veiculos/${tipo}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        marca,
        preco: Number(preco), //O campo sempre devolve texto, e a API exige número
        modelo,
        [campo]: Number(especifico),
      }),
    });

    if (!resposta.ok) {
      alert('Não foi possível cadastrar. Confira os dados.');
      return;
    }

    // deu certo: limpa os campos
    setMarca('');
    setModelo('');
    setPreco('');
    setEspecifico('');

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
      <label className="sm:col-span-2">
        Tipo
        <select
          value={tipo}
          onChange={(evento) => {
            setTipo(evento.target.value);
            setEspecifico(''); //para 4 portas não virarem 4 cilindradas
          }}
          className={estiloCampo}
        >
          <option value="carros">Carro</option>
          <option value="motos">Moto</option>
          <option value="caminhoes">Caminhão</option>
        </select>
      </label>

      <label>
        Marca
        <input
          value={marca}
          onChange={(evento) => setMarca(evento.target.value)}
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
        Preço
        <input
          type="number"
          value={preco}
          onChange={(evento) => setPreco(evento.target.value)}
          className={estiloCampo}
        />
      </label>

      <label>
        {rotulo}
        <input
          type="number"
          value={especifico}
          onChange={(evento) => setEspecifico(evento.target.value)}
          className={estiloCampo}
        />
      </label>

      <button className="rounded-md bg-red-700 px-4 py-2 font-semibold text-white hover:bg-red-800 sm:col-span-2">
        Cadastrar veículo
      </button>
    </form>
  );
}

export default FormularioVeiculo;