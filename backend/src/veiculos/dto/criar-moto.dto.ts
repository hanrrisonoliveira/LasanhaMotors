import { IsNotEmpty, IsNumber, IsPositive, IsString } from "class-validator";


export class CriarMotoDto {
    @IsString()
    @IsNotEmpty()
    marca: string;

    @IsString()
    @IsNotEmpty()
    modelo: string;
    
    @IsNumber()
    @IsPositive()
    preco: number;

    @IsNumber()
    @IsPositive()
    cilindradas: number;
}