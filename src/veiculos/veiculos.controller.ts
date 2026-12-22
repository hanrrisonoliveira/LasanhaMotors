import { Controller, Get, Param, ParseIntPipe, NotFoundException } from '@nestjs/common';
import { Veiculo } from './veiculo.js';
import { Carro } from './carro.js';
import { Moto } from './moto.js';
import { Caminhao } from './caminhao.js';

@Controller('veiculos')
export class VeiculosController {
    private readonly estoque: Veiculo[] = [
        new Carro(1, 'Peugeot', '206', 19990, 4),
        new Moto(2, 'Yamaha', 'R3', 22990, 300),
        new Caminhao(3,'Volvo', 'FH', 350000, 3)
    ];

    @Get(':id')
    buscar(@Param('id', ParseIntPipe) id: number) {
     const veiculo = this.estoque.find((v) => v.id === id);
     if (!veiculo) {
        throw new NotFoundException(`Veículo com ID ${id} não encontrado.`);
     }
     return veiculo?.resumo();   
    }
}
