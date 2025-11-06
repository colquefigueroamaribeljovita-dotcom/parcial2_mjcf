<script setup lang="ts">
import type { NivelAcademico } from '@/models/nivel-academico'
import { nivelesAcademicosService } from '@/services/niveles-academicos.service'
import { Button, InputText, Textarea } from 'primevue'
import { useToast } from 'primevue/usetoast'
import { onMounted, ref, watch } from 'vue'

const props = defineProps<{
  item: NivelAcademico | null
}>()

const emit = defineEmits<{
  saved: []
  cancel: []
}>()

const toast = useToast()

const form = ref({
  nombre: '',
  descripcion: '',
})

const errors = ref({
  nombre: '',
})

const loading = ref(false)

function validateForm(): boolean {
  errors.value = { nombre: '' }
  let isValid = true

  if (!form.value.nombre.trim()) {
    errors.value.nombre = 'El nombre es requerido'
    isValid = false
  } else if (form.value.nombre.length > 20) {
    errors.value.nombre = 'El nombre no debe exceder 20 caracteres'
    isValid = false
  }

  return isValid
}

async function handleSubmit() {
  if (!validateForm()) {
    return
  }

  loading.value = true
  try {
    const data: Omit<NivelAcademico, 'id'> = {
      nombre: form.value.nombre.trim(),
      descripcion: form.value.descripcion?.trim() || undefined,
    }

    if (props.item?.id) {
      await nivelesAcademicosService.update(props.item.id, data)
      toast.add({
        severity: 'success',
        summary: 'Éxito',
        detail: 'Nivel académico actualizado correctamente',
        life: 3000,
      })
    } else {
      await nivelesAcademicosService.create(data)
      toast.add({
        severity: 'success',
        summary: 'Éxito',
        detail: 'Nivel académico creado correctamente',
        life: 3000,
      })
    }

    emit('saved')
  } catch (error: any) {
    toast.add({
      severity: 'error',
      summary: 'Error',
      detail: error.response?.data?.message || 'No se pudo guardar el nivel académico',
      life: 3000,
    })
  } finally {
    loading.value = false
  }
}

function handleCancel() {
  emit('cancel')
}

watch(
  () => props.item,
  (newItem) => {
    if (newItem) {
      form.value = {
        nombre: newItem.nombre,
        descripcion: newItem.descripcion || '',
      }
    } else {
      form.value = {
        nombre: '',
        descripcion: '',
      }
    }
    errors.value = { nombre: '' }
  },
  { immediate: true },
)
</script>

<template>
  <div>
    <form @submit.prevent="handleSubmit">
      <div class="mb-3">
        <label for="nombre" class="block mb-2">Nombre</label>
        <InputText
          id="nombre"
          v-model="form.nombre"
          :class="{ 'p-invalid': errors.nombre }"
          maxlength="20"
          placeholder="Ingrese el nombre"
          class="w-full"
        />
        <small class="p-error" v-if="errors.nombre">{{ errors.nombre }}</small>
      </div>

      <div class="mb-3">
        <label for="descripcion" class="block mb-2">Descripción</label>
        <Textarea
          id="descripcion"
          v-model="form.descripcion"
          rows="4"
          maxlength="500"
          placeholder="Ingrese la descripción (opcional)"
          class="w-full"
        />
      </div>

      <div class="flex gap-2 justify-end mt-3">
        <Button
          label="Cancelar"
          icon="pi pi-times"
          severity="secondary"
          @click="handleCancel"
          type="button"
        />
        <Button
          :label="props.item ? 'Actualizar' : 'Guardar'"
          icon="pi pi-check"
          :loading="loading"
          type="submit"
        />
      </div>
    </form>
  </div>
</template>

<style scoped></style>
