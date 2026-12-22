type Props = {
    marca: string;
    modelo: string;
    preco: number
    vendido: boolean;
    aoVender: () => void;
};

function CartaoVeiculo({ marca, modelo, preco, vendido, aoVender }: Props) {
    return (
        <article>
            <h2>{marca} {modelo}</h2>
            <p>{preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
            <button onClick={aoVender} disabled={vendido}>
                {vendido ? 'Vendido' : 'Vender'}
            </button>
        </article>
    );
}

export default CartaoVeiculo;