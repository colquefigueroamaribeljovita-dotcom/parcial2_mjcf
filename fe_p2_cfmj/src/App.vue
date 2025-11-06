<script setup lang="ts">
import { RouterView, useRouter } from 'vue-router'
import { Menubar, Toast } from 'primevue'

const router = useRouter()

const menuItems = [
  {
    label: 'Inicio',
    command: () => router.push('/'),
  },
  {
    label: 'Niveles Académicos',
    command: () => router.push('/niveles-academicos'),
  },
  {
    label: 'Programas',
    command: () => router.push('/programas'),
  },
]
</script>

<template>
  <Toast />
  <Menubar :model="menuItems">
    <template #start>
      <div class="flex align-items-center gap-2">
        <i class="pi pi-graduation-cap" style="font-size: 1.5rem"></i>
        <span class="font-semibold">USFX Postgrado</span>
      </div>
    </template>
  </Menubar>

  <div class="p-4">
    <RouterView />
  </div>
</template>

<style>
/* Solo ajustes mínimos para mejorar el header de la tabla */
.p-datatable .p-datatable-thead > tr > th {
  background: var(--p-primary-color) !important;
  color: white !important;
  font-weight: 600 !important;
}

.p-datatable .p-datatable-thead > tr > th .p-column-title {
  color: white !important;
}
</style>
