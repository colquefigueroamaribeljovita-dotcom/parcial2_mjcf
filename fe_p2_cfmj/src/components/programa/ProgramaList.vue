<script setup lang="ts">
import type { Programa } from '@/models/programa'
import { programasService } from '@/services/programas.service'
import ProgramaSave from './ProgramaSave.vue'
import { Button, Column, DataTable, Dialog, Tag } from 'primevue'
import { useToast } from 'primevue/usetoast'
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const toast = useToast()

const programas = ref<Programa[]>([])
const loading = ref(false)
const deleteDialog = ref(false)
const itemToDelete = ref<Programa | null>(null)
const formDialog = ref(false)
const editingItem = ref<Programa | null>(null)
const tableKey = ref(0)

async function loadData() {
  loading.value = true
  try {
    // El backend ya ordena por nivel académico según el enunciado
    programas.value = await programasService.getAll()
    // Resetear el ordenamiento de la tabla
    tableKey.value++
  } catch (error) {
    toast.add({
      severity: 'error',
      summary: 'Error',
      detail: 'No se pudieron cargar los programas',
      life: 3000,
    })
  } finally {
    loading.value = false
  }
}

function openNew() {
  editingItem.value = null
  formDialog.value = true
}

function editItem(item: Programa) {
  editingItem.value = item
  formDialog.value = true
}

function confirmDelete(item: Programa) {
  itemToDelete.value = item
  deleteDialog.value = true
}

async function deleteItem() {
  if (itemToDelete.value) {
    try {
      await programasService.delete(itemToDelete.value.id)
      toast.add({
        severity: 'success',
        summary: 'Éxito',
        detail: 'Programa eliminado correctamente',
        life: 3000,
      })
      await loadData()
    } catch (error) {
      toast.add({
        severity: 'error',
        summary: 'Error',
        detail: 'No se pudo eliminar el programa',
        life: 3000,
      })
    }
  }
  deleteDialog.value = false
  itemToDelete.value = null
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('es-BO', {
    style: 'currency',
    currency: 'BOB',
  }).format(Number(value))
}

function formatDate(value: Date | string): string {
  const date = new Date(value)
  return date.toLocaleDateString('es-BO')
}

function getEstadoSeverity(estado: string): string {
  switch (estado) {
    case 'En Planificación':
      return 'warn'
    case 'En curso':
      return 'success'
    case 'Finalizado':
      return 'info'
    default:
      return 'secondary'
  }
}

onMounted(() => {
  loadData()
})

defineExpose({ loadData })
</script>

<template>
  <div>
    <div class="flex justify-between align-items-center mb-3">
      <h2 class="m-0">Programas de Postgrado</h2>
      <div class="flex gap-2">
        <Button icon="pi pi-refresh" text @click="loadData" />
        <Button label="Nuevo" icon="pi pi-plus" size="small" severity="success" @click="openNew" />
      </div>
    </div>

    <DataTable :key="tableKey" :value="programas" :loading="loading" stripedRows>
      <Column field="id" header="ID" sortable></Column>
      <Column field="nivelAcademico.nombre" header="Nivel"></Column>
      <Column field="nombre" header="Nombre"></Column>
      <Column field="version" header="Versión"></Column>
      <Column field="duracionMeses" header="Duración (meses)"></Column>
      <Column field="costo" header="Costo">
        <template #body="{ data }">
          {{ formatCurrency(data.costo) }}
        </template>
      </Column>
      <Column field="fechaInicio" header="Fecha Inicio">
        <template #body="{ data }">
          {{ formatDate(data.fechaInicio) }}
        </template>
      </Column>
      <Column field="estado" header="Estado">
        <template #body="{ data }">
          <Tag :value="data.estado" :severity="getEstadoSeverity(data.estado)" />
        </template>
      </Column>
      <Column header="Acciones">
        <template #body="{ data }">
          <Button icon="pi pi-pencil" text @click="editItem(data)" />
          <Button icon="pi pi-trash" text severity="danger" @click="confirmDelete(data)" />
        </template>
      </Column>
      <template #empty> No se encontraron programas. </template>
    </DataTable>

    <Dialog
      v-model:visible="deleteDialog"
      header="Confirmar Eliminación"
      :style="{ width: '25rem' }"
    >
      <p>¿Está seguro de que deseas eliminar el programa {{ itemToDelete?.nombre }}?</p>
      <div class="flex justify-end gap-2">
        <Button label="Cancelar" severity="secondary" @click="deleteDialog = false" />
        <Button label="Eliminar" severity="danger" @click="deleteItem" />
      </div>
    </Dialog>

    <Dialog
      v-model:visible="formDialog"
      :header="editingItem ? 'Editar Programa' : 'Nuevo Programa'"
      :style="{ width: '700px' }"
      modal
    >
      <ProgramaSave
        :item="editingItem"
        @saved="
          () => {
            formDialog = false
            loadData()
          }
        "
        @cancel="formDialog = false"
      />
    </Dialog>
  </div>
</template>

<style scoped></style>
