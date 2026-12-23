type Props = {
    marca: string;
    modelo: string;
    preco: number
    vendido: boolean;
    aoVender: () => void;
};

function CartaoVeiculo({ marca, modelo, preco, vendido, aoVender }: Props) {
    return (
        <article className="bg-white p-5 rounded-lg">
            <h2 className="text-lg font-semibold">{marca} {modelo}</h2>
            <p className="mt-1 text-2xl font-bold text-red-700">{preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
            <button onClick={aoVender} 
            disabled={vendido} 
            className="mt-4 w-full rounded-md bg-red-700 px-4 py-2 font-semibold text-white hover:bg-red-800 disabled:bg-gray-300 disabled:text-gray-600">
                {vendido ? 'Vendido' : 'Vender'}
            </button>
        </article>
    );
}

export default CartaoVeiculo;