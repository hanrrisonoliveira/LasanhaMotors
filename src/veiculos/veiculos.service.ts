import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { Veiculo } from './veiculo.js';
import { Carro } from './carro.js';
import { Moto } from './moto.js';
import { Caminhao } from './caminhao.js';

@Injectable()
export class VeiculosService { //service é responsável por implementar a lógica de negócio da aplicação
    private readonly estoque: Veiculo[] = [
        new Carro(1, 'Peugeot', '206', 19990, 4),
        new Moto(2, 'Yamaha', 'R3', 22990, 300),
        new Caminhao(3,'Volvo', 'FH', 350000, 3)
    ];

    listar(): Veiculo[] {
        return this.estoque;
    }

    buscar(id: number): Veiculo {
        const veiculo = this.estoque.find((v) => v.id === id);
        if (!veiculo) {
            throw new NotFoundException(`Veículo com ID ${id} não encontrado.`);
        }
        return veiculo;
    }

    vender (id: number): Veiculo {
        const veiculo = this.buscar(id);
        if (veiculo.vendido) {
            throw new ConflictException(`Veículo com ID ${id} já foi vendido.`);
        }
        veiculo.vender();
        return veiculo;
    }
}
