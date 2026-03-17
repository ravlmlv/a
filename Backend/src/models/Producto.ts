import { Entity,  Column, PrimaryGeneratedColumn} from "typeorm";

Entity()
export class Producto {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    nombre: string;

    @Column()
    url_foto: string;

    @Column()
    precio: number;

    @Column()
    stock: number;

    @Column({ type: "decimal", precision: 10, scale: 2 })
    costo: number;

}
