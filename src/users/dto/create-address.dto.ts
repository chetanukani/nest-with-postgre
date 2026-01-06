import { ApiProperty } from "@nestjs/swagger";
import { IsEnum, IsLatitude, IsLongitude, IsNotEmpty, IsNumber, IsString, IsUUID, } from "class-validator";
import { AddressType } from "../enums/address.enum";
import { Type } from "class-transformer";
import { User } from "../entities/user.entity";

export class CreateAddressDto {
    @ApiProperty({ example: 'A105' })
    @IsNotEmpty()
    @IsString()
    house_number: string

    @ApiProperty({ example: 'Ground Floor' })
    @IsNotEmpty()
    @IsString()
    floor_number: string

    @ApiProperty({ example: 'UC Homes' })
    @IsNotEmpty()
    @IsString()
    building_name: string

    @ApiProperty({ example: 'ABC Society' })
    @IsNotEmpty()
    @IsString()
    address_line_1: string

    @ApiProperty({ example: 'Near Imax' })
    @IsNotEmpty()
    address_line_2: string

    @ApiProperty({ example: 'Prahladnagar' })
    @IsNotEmpty()
    landmark: string

    @ApiProperty({ example: 23.03377958837118 })
    @IsNotEmpty()
    @IsNumber()
    @IsLatitude()
    lat: number

    @ApiProperty({ example: 72.51992128541863 })
    @IsNotEmpty()
    @IsLongitude()
    lng: number

    @ApiProperty({ example: 'Ahmedabad' })
    @IsNotEmpty()
    @IsString()
    city: string


    @ApiProperty({ example: 'Gujarat' })
    @IsNotEmpty()
    state: string

    @ApiProperty({ example: 'India' })
    @IsNotEmpty()
    country: string

    @ApiProperty({ example: '123456' })
    @IsNotEmpty()
    postal_code: string

    @IsEnum(AddressType)
    type: AddressType = AddressType.HOME

    @IsNotEmpty()
    @IsUUID()
    @Type(() => User)
    buyer: User

}