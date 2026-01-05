import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./user.entity"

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
    lat: number

    @Column()
    lng: number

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
        enum: ['HOME', 'OFFICE', 'OTHER'],
        default: 'HOME'
    })
    type: string

    buyer: User

    @CreateDateColumn()
    createdAt: Date

} 