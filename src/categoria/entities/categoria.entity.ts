import { Transform, TransformFnParams } from "class-transformer";
import { IsNotEmpty } from "class-validator";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Produto } from "../../produto/entities/produto.entity";



@Entity({name: "tb_categorias"})

export class Categoria{
    @PrimaryGeneratedColumn()
    id:number;

    //CRIAÇÃO DA DESCRIAÇÃO DA CATEGORIA
    @Transform(({value}: TransformFnParams) => value?.trim())
    @IsNotEmpty()
    @Column({length: 100, nullable: false})
    descricao: string;

    //Relacionamento com Produto
    @OneToMany(() => Produto,(produto)=> produto.categoria)
    produto: Produto[];
}