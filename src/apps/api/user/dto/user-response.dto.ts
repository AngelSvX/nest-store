import { Exclude, Expose } from "class-transformer";
import { IUserData } from "../interfaces/user-data.interface";

@Exclude()
export class UserResponseDto {
    @Expose({name: 'id'})
    id: number;
    @Expose({name: 'email'})
    email: string;
    @Exclude()
    password: string;
    @Expose({name: 'first_name'})
    firstName: string;
    @Expose({name: 'last_name'})
    lastName: string;
    @Expose({name: 'is_active'})
    isActive: boolean;
    @Expose({name: 'created_at'})
    createdAt: string;
    @Expose({name: 'updated_at'})
    updatedAt: string;

    constructor(partial: Partial<IUserData>) {
        Object.assign(this, partial);
    }
}
