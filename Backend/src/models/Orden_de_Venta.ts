import { Entity, PrimaryGeneratedColumn, Column, ManyToMany, ManyToOne } from "typeorm";
import { Cliente } from "./Cliente";
import { Producto } from "./Producto";
@Entity()
export class Orden_de_Venta {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne( () => Cliente, (cliente) => cliente.id)
    id_cliente: number;

    @ManyToMany(() => Producto, (producto) => producto.id)
    id_producto: number;

    @Column()
    cantidad: number;

}