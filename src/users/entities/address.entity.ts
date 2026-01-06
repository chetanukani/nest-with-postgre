import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./user.entity"
import { AddressType } from "../enums/address.enum";

@Entity('address')
export class Address {
    @PrimaryGeneratedColumn('uuid')
    id: string

    @Column()
    house_number: string

    @Column()
    floor_number: string

    @Column()
    building_name: string

    @Column()
    address_line_1: string

    @Column()
    address_line_2: string

    @Column()
    landmark: string

    @Column()
    lat: string

    @Column()
    lng: string

    @Column()
    city: string

    @Column()
    state: string

    @Column()
    country: string

    @Column()
    postal_code: string

    @Column({
        type: 'enum',
        enum: AddressType,
        default: AddressType.HOME
    })
    type: AddressType

    @ManyToOne(() => User, (user) => user.addresses)
    buyer: User

    @CreateDateColumn()
    createdAt: Date

} 