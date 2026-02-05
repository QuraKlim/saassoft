import { reactive } from 'vue'

import { EType } from './account.interface'
import type { ErrorsState, IAccount, RowErrors } from './account.interface'

export function useValidation() {
    const errors = reactive<ErrorsState>({})

    function validateItem(value: string, field: string, item: IAccount): boolean {
        const itemErrors: RowErrors = {}

        if (field === 'login' || (field === 'password' && item.type === EType.LOCAL)) {
            if (value.length > 100) {
                itemErrors[field] = {
                    touched: true,
                    errorMessage: 'Не более 100 симоволов',
                }
            } else if (value.length === 0) {
                itemErrors[field] = {
                    touched: true,
                    errorMessage: 'Обязательное поле',
                }
            } else {
                if (errors[item.id]) {
                    errors[item.id]![field] = null
                }
            }
        } else if (field === 'tags') {
            if (value.length > 50) {
                itemErrors[field] = {
                    touched: true,
                    errorMessage: 'Не более 50 симоволов',
                }
            } else {
                if (errors[item.id]) {
                    errors[item.id]![field] = null
                }
            }
        }
        errors[item.id] = { ...errors[item.id], ...itemErrors }
        console.log(itemErrors)

        return Object.keys(itemErrors).length === 0
    }

    function getError(itemId: number, field: string) {
        const error = errors[itemId]?.[field]
        return error?.touched && error.errorMessage ? error.errorMessage : ''
    }

    return {
        errors,
        validateItem,
        getError,
    }
}
