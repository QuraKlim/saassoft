<template>
    <div>{{ tags }}</div>
    <div>{{ type }}</div>
    <div>{{ login }}</div>
    <div>{{ password }}</div>
</template>

<script lang="ts" setup>
import type { IAccount } from '../model'

defineProps<IAccount>()
</script>
