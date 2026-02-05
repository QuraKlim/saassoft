export enum EType {
    LOCAL = 'LOCAL',
    LDAP = 'LDAP',
}

export interface ITag {
    text: string
}

export interface IAccount {
    id: number
    tags: ITag[] | string
    type: EType | undefined
    login: string
    password: string | null
}

interface IError {
    touched: Boolean
    errorMessage: string
}

export type RowErrors = Record<string, IError | null>

export type ErrorsState = Record<number, RowErrors>
