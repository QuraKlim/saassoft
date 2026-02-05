import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

import type { IAccount } from './account.interface'

export const useAccountsStore = defineStore('accounts', () => {
    const accounts = ref<IAccount[]>([])

    const savedData = localStorage.getItem('accountList')

    if (savedData) {
        accounts.value = JSON.parse(savedData)
    }

    const accountList = computed(() => {
        return accounts.value.map((account) => ({
            ...account,
            tags: Array.isArray(account.tags)
                ? account.tags.map((tag) => tag.text).join('; ')
                : 'account.tags',
        }))
    })

    function addAccount(data: IAccount) {
        accounts.value.push(data)
    }

    function editAccount({ id, ...args }: IAccount) {
        const index = accounts.value.findIndex((account) => account.id === id)
        accounts.value[index] = { id, ...args }
    }

    function deleteAccount(id: number) {
        accounts.value = accounts.value.filter((account) => account.id !== id)
    }

    watch(
        accounts,
        (data) => {
            localStorage.setItem('accountList', JSON.stringify(data))
        },
        { deep: true },
    )

    return { accounts, accountList, addAccount, editAccount, deleteAccount }
})
