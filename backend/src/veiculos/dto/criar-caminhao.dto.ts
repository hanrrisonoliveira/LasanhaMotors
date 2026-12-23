import { IsNotEmpty, IsNumber, IsPositive, IsString } from "class-validator";


export class CriarCaminhaoDto {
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
    eixos: number;
}