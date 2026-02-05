<script setup lang="ts">
import { AccountListPage } from '@/pages/accounts'
</script>

<template>
    <section class="section">
        <div class="content">
            <AccountListPage />
        </div>
    </section>
</template>

<style scoped>
.section {
    padding: 0 40px;
    display: inline-block;
    width: 100%;
    display: flex;
    justify-content: center;
}
.content {
    width: 1200px;
}
</style>
