<script setup lang="ts">
import type { NivelAcademico } from '@/models/nivel-academico'
import { nivelesAcademicosService } from '@/services/niveles-academicos.service'
import NivelAcademicoSave from './NivelAcademicoSave.vue'
import { Button, Column, DataTable, Dialog } from 'primevue'
import { useToast } from 'primevue/usetoast'
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const toast = useToast()

const nivelesAcademicos = ref<NivelAcademico[]>([])
const loading = ref(false)
const deleteDialog = ref(false)
const itemToDelete = ref<NivelAcademico | null>(null)
const formDialog = ref(false)
const editingItem = ref<NivelAcademico | null>(null)

async function loadData() {
  loading.value = true
  try {
    const data = await nivelesAcademicosService.getAll()
    // Ordenar por ID ascendente
    nivelesAcademicos.value = data.sort((a, b) => a.id - b.id)
  } catch (error) {
    toast.add({
      severity: 'error',
      summary: 'Error',
      detail: 'No se pudieron cargar los niveles académicos',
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

function editItem(item: NivelAcademico) {
  editingItem.value = item
  formDialog.value = true
}

function confirmDelete(item: NivelAcademico) {
  itemToDelete.value = item
  deleteDialog.value = true
}

async function deleteItem() {
  if (itemToDelete.value) {
    try {
      await nivelesAcademicosService.delete(itemToDelete.value.id)
      toast.add({
        severity: 'success',
        summary: 'Éxito',
        detail: 'Nivel académico eliminado correctamente',
        life: 3000,
      })
      await loadData()
    } catch (error) {
      toast.add({
        severity: 'error',
        summary: 'Error',
        detail: 'No se pudo eliminar el nivel académico',
        life: 3000,
      })
    }
  }
  deleteDialog.value = false
  itemToDelete.value = null
}

onMounted(() => {
  loadData()
})

defineExpose({ loadData })
</script>

<template>
  <div>
    <div class="flex justify-between align-items-center mb-3">
      <h2 class="m-0">Niveles Académicos</h2>
      <div class="flex gap-2">
        <Button icon="pi pi-refresh" text @click="loadData" />
        <Button label="Nuevo" icon="pi pi-plus" size="small" severity="success" @click="openNew" />
      </div>
    </div>

    <DataTable :value="nivelesAcademicos" :loading="loading" stripedRows>
      <Column field="id" header="ID"></Column>
      <Column field="nombre" header="Nombre"></Column>
      <Column field="descripcion" header="Descripción"></Column>
      <Column header="Acciones">
        <template #body="{ data }">
          <Button icon="pi pi-pencil" text @click="editItem(data)" />
          <Button icon="pi pi-trash" text severity="danger" @click="confirmDelete(data)" />
        </template>
      </Column>
      <template #empty> No se encontraron niveles académicos. </template>
    </DataTable>

    <Dialog
      v-model:visible="deleteDialog"
      header="Confirmar Eliminación"
      :style="{ width: '25rem' }"
    >
      <p>¿Está seguro de que deseas eliminar el nivel académico {{ itemToDelete?.nombre }}?</p>
      <div class="flex justify-end gap-2">
        <Button label="Cancelar" severity="secondary" @click="deleteDialog = false" />
        <Button label="Eliminar" severity="danger" @click="deleteItem" />
      </div>
    </Dialog>

    <Dialog
      v-model:visible="formDialog"
      :header="editingItem ? 'Editar Nivel Académico' : 'Nuevo Nivel Académico'"
      :style="{ width: '600px' }"
      modal
    >
      <NivelAcademicoSave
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
