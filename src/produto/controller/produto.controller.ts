import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post, Put, Query } from "@nestjs/common";
import { ProdutoService } from "../services/produto.service";
import { Produto } from "../entities/produto.entity";


@Controller("/produtos")

export class ProdutoController{

    constructor(
        private readonly produtoService: ProdutoService
    ){}

    @Get()
    @HttpCode(HttpStatus.OK)
    findAll(): Promise<Produto[]>{
        return this.produtoService.findAll();
    }

    @Get('/:id')
    @HttpCode(HttpStatus.OK)
    findById(@Param('id', ParseIntPipe) id: number): Promise<Produto>{
        return this.produtoService.findById(id);
    }

    @Get('titulo/:titulo')
    @HttpCode(HttpStatus.OK)
    findAllByTitulo(@Param('titulo')titulo: string):Promise<Produto[]>{
        return this.produtoService.findAllByTitulo(titulo);
    }

    @Get('preco/maior/:preco')
    @HttpCode(HttpStatus.OK)
    findAllByPrecoMaior(@Param('preco', ParseIntPipe) preco: number):Promise<Produto[]>{
        return this.produtoService.FindAllByPrecoMaior(preco);
    }

    @Get('preco/menor/:preco')
    @HttpCode(HttpStatus.OK)
    findAllByPrecoMenor(@Param('preco', ParseIntPipe) preco: number):Promise<Produto[]>{
        return this.produtoService.FindAllByPrecoMenor(preco);
    }

    //QUANTIDADE
    @Get("/quantidade")
    findByQuantidade(
    @Query("maior") maior?: number,
    @Query("menor") menor?: number
    ){
        return this.produtoService.findAllByQuant(maior, menor)
    }

    
    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(@Body() produto: Produto): Promise<Produto>{
        return this.produtoService.create(produto);
    }

    @Put()
    @HttpCode(HttpStatus.OK)
    update(@Body() produto: Produto): Promise<Produto>{
        return this.produtoService.update(produto);
    }
    
    @Delete('/:id')
    @HttpCode(HttpStatus.OK)
    delete(@Param('id', ParseIntPipe) id: number){
        return this.produtoService.delete(id);
    }
}