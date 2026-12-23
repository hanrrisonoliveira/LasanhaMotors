import { ChildEntity, Column } from 'typeorm';
import { Veiculo } from './veiculo.js';

@ChildEntity('moto') //essa classe é filha de Veiculo, e vai ser salva na mesma tabela que Veiculo
export class Moto extends Veiculo { //Moto herda de Veiculo (herança)
    @Column() //coluna do banco de dados
    readonly cilindradas: number;

    constructor(marca: string, modelo: string, preco: number, cilindradas: number) {
        super(marca, modelo, preco); //chama o construtor da classe pai (Veiculo)
        this.cilindradas = cilindradas; //moto só cuida do que é dela
    }

    calcularRevisao(): number { //polimorfismo: o método calcularRevisao é diferente para cada classe filha
        if (this.cilindradas > 150) { 
            return 500;
        }
        return 300;
    }
}