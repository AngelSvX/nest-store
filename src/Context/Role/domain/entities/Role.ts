export type RolePrimitives = Readonly<{
    id: number,
    name: string,
    description: string,
    createdAt: string
}>

export class Role {
    constructor (
        private readonly props: RolePrimitives
    ) {}

    static fromPrimitives (props: RolePrimitives): Role {
        return new Role({
            id: props.id,
            name: props.name,
            description: props.description,
            createdAt: props.createdAt
        })
    }

    toPrimitives (): RolePrimitives {
        return {
            id: this.props.id,
            name: this.props.name,
            description: this.props.description,
            createdAt: this.props.createdAt
        }
    }

    get id (): number {
        return this.props.id
    }

    get name (): string {
        return this.props.name
    }

    get description (): string {
        return this.props.description
    }

    get createdAt (): string {
        return this.props.createdAt
    }

    static create(props: {
        name: string,
        description: string,
    }) {
        return new Role({
            id: 0,
            name: props.name,
            description: props.description,
            createdAt: new Date().toLocaleDateString()
        })
    }

}