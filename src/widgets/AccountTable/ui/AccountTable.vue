<template>
    <div class="header">
        <h2>Учетные записи</h2>
        <Button class="header-button" @click="addRow">+</Button>
    </div>

    <DataTable
        :value="accountStore.accountList"
        editMode="cell"
        @cell-edit-complete="onCellEditComplete"
    >
        <Column
            v-for="col of columns"
            :key="col.field"
            :field="col.field"
            :header="col.header"
            style="width: 25%"
        >
            <template #body="{ data, field }">
                <Select
                    v-if="field === 'type'"
                    :options="typeOptions"
                    v-model="data[field]"
                    optionLabel="label"
                    optionValue="value"
                    placeholder="Тип аккаунта"
                    fluid
                />
                <div v-else-if="data[field as string]?.length" class="value">
                    <div>{{ data[field as string] }}</div>
                </div>
                <div v-else-if="field === 'password' && data.type === EType.LDAP"></div>
                <InputText
                    v-else
                    :invalid="Boolean(getError(data.id, field as string))"
                    placeholder="Введите текст"
                    fluid
                />
                <Message
                    v-if="Boolean(getError(data.id, field as string))"
                    severity="error"
                    size="small"
                    variant="simple"
                    style="position: absolute"
                    >{{ getError(data.id, field as string) }}</Message
                >
            </template>
            <template #editor="{ data, field }">
                <template v-if="field == 'type'">
                    <Select
                        :options="typeOptions"
                        v-model="data[field]"
                        optionLabel="label"
                        optionValue="value"
                        placeholder="Тип аккаунта"
                        fluid
                    />
                </template>
                <div v-else-if="field === 'password' && data.type === EType.LDAP"></div>
                <template v-else>
                    <InputText
                        autofocus
                        fluid
                        placeholder="Введите текст"
                        v-model="data[field]"
                        :class="{ invalid: errors[data.id]?.[field] }"
                    />
                    <Message
                        v-if="Boolean(getError(data.id, field as string))"
                        severity="error"
                        size="small"
                        variant="simple"
                        style="position: absolute"
                        >{{ getError(data.id, field) }}</Message
                    >
                </template>
            </template>
        </Column>
        <Column>
            <template #body="{ data }">
                <Button @click="accountStore.deleteAccount(data.id)">
                    <img :src="TrashIcon" alt="trash" />
                </Button>
            </template>
        </Column>
        <template #empty>Данных пока нет, добавьте их по кнопке +</template>
    </DataTable>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import {
    Button,
    Column,
    InputText,
    Message,
    Select,
    DataTable,
    type DataTableCellEditCompleteEvent,
} from 'primevue'

import { EType, parseTags, useAccountsStore } from '@/entities/account'
import { useValidation } from '@/entities/account'

import TrashIcon from '@/shared/icons/trash.svg'

const accountStore = useAccountsStore()
const { errors, validateItem, getError } = useValidation()

const columns = ref([
    { field: 'tags', header: 'Метки' },
    { field: 'type', header: 'Тип записи *' },
    { field: 'login', header: 'Логин *' },
    { field: 'password', header: 'Пароль *' },
])

const typeOptions = [
    { label: 'Локальная', value: EType.LOCAL },
    { label: 'LDAP', value: EType.LDAP },
]

function addRow() {
    const newRow = {
        id: accountStore.accountList.length + 1,
        tags: [],
        type: EType.LOCAL,
        login: '',
        password: '',
    }
    accountStore.addAccount(newRow)
}

const onCellEditComplete = (event: DataTableCellEditCompleteEvent) => {
    const { data, newValue, field } = event
    console.log(data, newValue, field)
    const newData = structuredClone(data)
    if (field === 'tags') {
        newData.tags = parseTags(newValue)
    } else {
        newData.tags = parseTags(newData.tags)
        newData[field] = newValue
    }
    if (newData.type === EType.LDAP) {
        newData.password = null
    }
    if (validateItem(newValue, field, data)) {
        accountStore.editAccount(newData)
    }
}

watch(errors, () => console.log(errors))
</script>

<style scoped>
.header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 15px;
}
.header-button {
    width: 40px;
    height: 40px;
}
.invalid {
    border: 1px solid #ef4444 !important;
}
</style>
