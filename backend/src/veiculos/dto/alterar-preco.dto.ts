import { IsNumber, IsPositive } from 'class-validator';

export class AlterarPrecoDto {
    @IsNumber()
    @IsPositive()
    preco: number;
}