import { Veiculo } from './veiculo.js';

export class Moto extends Veiculo { //Moto herda de Veiculo (herança)
    readonly cilindradas: number;

    constructor(id: number, marca: string, modelo: string, preco: number, cilindradas: number) {
        super(id, marca, modelo, preco); //chama o construtor da classe pai (Veiculo)
        this.cilindradas = cilindradas; //moto só cuida do que é dela
    }

    calcularRevisao(): number { //polimorfismo: o método calcularRevisao é diferente para cada classe filha
        if (this.cilindradas > 150) { 
            return 500;
        }
        return 300;
    }
}