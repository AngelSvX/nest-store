export type UserPrimitives = Readonly<{
    id: number;
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
    roles: number[]
}>

export class User {
    private constructor (
        private readonly props: UserPrimitives
    ) {}

    static fromPrimivites (props: UserPrimitives): User {
        return new User({
            id: props.id,
            email: props.email,
            password: props.password,
            firstName: props.firstName,
            lastName: props.lastName,
            isActive: props.isActive,
            createdAt: props.createdAt,
            updatedAt: props.updatedAt,
            roles: props.roles
        })
    }

    toPrimitives (): UserPrimitives {
        return {
            id: this.props.id,
            email: this.props.email,
            password: this.props.password,
            firstName: this.props.firstName,
            lastName: this.props.lastName,
            isActive: this.props.isActive,
            createdAt: this.props.createdAt,
            updatedAt: this.props.updatedAt,
            roles: this.props.roles
        }
    }

    get id (): number {
        return this.props.id
    }
    get email (): string {
        return this.props.email
    }
    get password (): string {
        return this.props.password
    }
    get firstName (): string {
        return this.props.firstName
    }
    get lastName (): string {
        return this.props.lastName
    }
    get isActive (): boolean {
        return this.props.isActive
    }
    get createdAt (): string {
        return this.props.createdAt
    }
    get updatedAt (): string {
        return this.props.updatedAt
    }
    get roles (): number[] {
        return this.props.roles
    }

    static create(props: {
        email: string;
        password: string;
        firstName: string;
        lastName: string;
        isActive: boolean;
        roles: number[]
    }){
        return new User({
            id: 0,
            firstName: props.firstName,
            lastName: props.lastName,
            email: props.email,
            password: props.password,
            isActive: true,
            createdAt: new Date().toLocaleDateString(),
            updatedAt: new Date().toLocaleDateString(),
            roles: props.roles
        })
    }

}