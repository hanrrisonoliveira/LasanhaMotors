import { ChildEntity, Column } from 'typeorm';
import { Veiculo } from './veiculo.js';

@ChildEntity('carro') //essa classe é filha de Veiculo, e vai ser salva na mesma tabela que Veiculo
export class Carro extends Veiculo { //Carro herda de Veiculo (herança)
    @Column() //coluna do banco de dados
    readonly portas: number;

    constructor(marca: string, modelo: string, preco: number, portas: number) {
        super(marca, modelo, preco); //chama o construtor da classe pai (Veiculo)
        this.portas = portas; //carro só cuida do que é dele
    }

    calcularRevisao(): number { //polimorfismo: o método calcularRevisao é diferente para cada classe filha
        return 600;
    }
}