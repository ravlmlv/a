import { Column, Entity, ManyToOne, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Producto } from "./Producto";
@Entity()
export class Detalle_Orden {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Producto)
    id_producto: Producto;

    @Column()
    nombre_producto: string;

    @Column()
    cantidad: number;

    @Column({ type: "decimal", precision: 10, scale: 2 })
    precio_unitario: number;

    @Column( () => Producto)
    costo_unitario: Producto["costo"];
}