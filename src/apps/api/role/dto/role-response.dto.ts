import { Exclude, Expose } from "class-transformer";
import { IRoleData } from "../interfaces/role-data.interface";

@Exclude()
export class RoleResponseDto {
    @Expose({name: 'id'})
    id: number;
    @Expose({name: 'name'})
    name: string;
    @Expose({name: 'description'})
    description: string;
    @Expose({name: 'created_at'})
    createdAt: string

    constructor(partial: Partial<IRoleData>) {
        Object.assign(this, partial);
    }
}
