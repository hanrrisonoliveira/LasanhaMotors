import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { Veiculo } from './entity/veiculo.js';
import { Carro } from './entity/carro.js';
import { Moto } from './entity/moto.js';
import { Caminhao } from './entity/caminhao.js';
import { CriarCarroDto } from './dto/criar-carro.dto.js';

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

    cadastrarCarro(dados: CriarCarroDto): Veiculo {
        const id = this.estoque.length + 1;
        const carro = new Carro(id, dados.marca, dados.modelo, dados.preco, dados.portas);
        this.estoque.push(carro);
        return carro;
    }

    alterarPreco(id: number, novoPreco: number): Veiculo {
        const veiculo = this.buscar(id);
        veiculo.alterarPreco(novoPreco);
        return veiculo;
    }
}
