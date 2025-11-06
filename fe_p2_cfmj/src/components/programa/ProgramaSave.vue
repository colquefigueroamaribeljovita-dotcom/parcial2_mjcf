<script setup lang="ts">
import type { NivelAcademico } from '@/models/nivel-academico'
import type { Programa } from '@/models/programa'
import { nivelesAcademicosService } from '@/services/niveles-academicos.service'
import { programasService } from '@/services/programas.service'
import { Button, DatePicker, InputNumber, InputText, Select, Textarea } from 'primevue'
import { useToast } from 'primevue/usetoast'
import { onMounted, ref, watch } from 'vue'

const props = defineProps<{
  item: Programa | null
}>()

const emit = defineEmits<{
  saved: []
  cancel: []
}>()

const toast = useToast()

const estadosOptions = ['En Planificación', 'En curso', 'Finalizado']
const nivelesAcademicos = ref<NivelAcademico[]>([])

const form = ref({
  idNivelAcademico: null as number | null,
  nombre: '',
  descripcion: '',
  version: null as number | null,
  duracionMeses: null as number | null,
  costo: null as number | null,
  fechaInicio: null as Date | null,
  estado: '',
})

const errors = ref({
  idNivelAcademico: '',
  nombre: '',
  descripcion: '',
  version: '',
  duracionMeses: '',
  costo: '',
  fechaInicio: '',
  estado: '',
})

const loading = ref(false)

function validateForm(): boolean {
  errors.value = {
    idNivelAcademico: '',
    nombre: '',
    descripcion: '',
    version: '',
    duracionMeses: '',
    costo: '',
    fechaInicio: '',
    estado: '',
  }
  let isValid = true

  if (!form.value.idNivelAcademico) {
    errors.value.idNivelAcademico = 'El nivel académico es requerido'
    isValid = false
  }

  if (!form.value.nombre.trim()) {
    errors.value.nombre = 'El nombre es requerido'
    isValid = false
  }

  if (!form.value.descripcion.trim()) {
    errors.value.descripcion = 'La descripción es requerida'
    isValid = false
  }

  if (!form.value.version || form.value.version < 1) {
    errors.value.version = 'La versión es requerida y debe ser mayor a 0'
    isValid = false
  }

  if (!form.value.duracionMeses || form.value.duracionMeses < 1) {
    errors.value.duracionMeses = 'La duración es requerida y debe ser mayor a 0'
    isValid = false
  }

  if (form.value.costo === null || form.value.costo < 0) {
    errors.value.costo = 'El costo es requerido y debe ser mayor o igual a 0'
    isValid = false
  }

  if (!form.value.fechaInicio) {
    errors.value.fechaInicio = 'La fecha de inicio es requerida'
    isValid = false
  }

  if (!form.value.estado) {
    errors.value.estado = 'El estado es requerido'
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
    const data: Omit<Programa, 'id' | 'nivelAcademico'> = {
      idNivelAcademico: form.value.idNivelAcademico!,
      nombre: form.value.nombre.trim(),
      descripcion: form.value.descripcion.trim(),
      version: form.value.version!,
      duracionMeses: form.value.duracionMeses!,
      costo: form.value.costo!,
      fechaInicio: form.value.fechaInicio?.toISOString().split('T')[0] || '',
      estado: form.value.estado as 'En Planificación' | 'En curso' | 'Finalizado',
    }

    if (props.item?.id) {
      await programasService.update(props.item.id, data)
      toast.add({
        severity: 'success',
        summary: 'Éxito',
        detail: 'Programa actualizado correctamente',
        life: 3000,
      })
    } else {
      await programasService.create(data)
      toast.add({
        severity: 'success',
        summary: 'Éxito',
        detail: 'Programa creado correctamente',
        life: 3000,
      })
    }

    emit('saved')
  } catch (error: any) {
    toast.add({
      severity: 'error',
      summary: 'Error',
      detail: error.response?.data?.message || 'No se pudo guardar el programa',
      life: 3000,
    })
  } finally {
    loading.value = false
  }
}

function handleCancel() {
  emit('cancel')
}

async function loadNivelesAcademicos() {
  try {
    nivelesAcademicos.value = await nivelesAcademicosService.getAll()
  } catch (error) {
    toast.add({
      severity: 'error',
      summary: 'Error',
      detail: 'No se pudieron cargar los niveles académicos',
      life: 3000,
    })
  }
}

watch(
  () => props.item,
  (newItem) => {
    if (newItem) {
      form.value = {
        idNivelAcademico: newItem.idNivelAcademico,
        nombre: newItem.nombre,
        descripcion: newItem.descripcion,
        version: newItem.version,
        duracionMeses: newItem.duracionMeses,
        costo: Number(newItem.costo),
        fechaInicio: new Date(newItem.fechaInicio),
        estado: newItem.estado,
      }
    } else {
      form.value = {
        idNivelAcademico: null,
        nombre: '',
        descripcion: '',
        version: null,
        duracionMeses: null,
        costo: null,
        fechaInicio: null,
        estado: '',
      }
    }
    errors.value = {
      idNivelAcademico: '',
      nombre: '',
      descripcion: '',
      version: '',
      duracionMeses: '',
      costo: '',
      fechaInicio: '',
      estado: '',
    }
  },
  { immediate: true },
)

onMounted(async () => {
  await loadNivelesAcademicos()
})
</script>

<template>
  <div>
    <form @submit.prevent="handleSubmit">
      <div class="mb-3">
        <label for="idNivelAcademico" class="block mb-2">Nivel Académico</label>
        <Select
          id="idNivelAcademico"
          v-model="form.idNivelAcademico"
          :options="nivelesAcademicos"
          optionLabel="nombre"
          optionValue="id"
          placeholder="Seleccione un nivel"
          :class="{ 'p-invalid': errors.idNivelAcademico }"
          class="w-full"
        />
        <small class="p-error" v-if="errors.idNivelAcademico">{{
          errors.idNivelAcademico
        }}</small>
      </div>

      <div class="mb-3">
        <label for="nombre" class="block mb-2">Nombre</label>
        <InputText
          id="nombre"
          v-model="form.nombre"
          :class="{ 'p-invalid': errors.nombre }"
          maxlength="100"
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
          maxlength="2000"
          :class="{ 'p-invalid': errors.descripcion }"
          placeholder="Ingrese la descripción"
          class="w-full"
        />
        <small class="p-error" v-if="errors.descripcion">{{ errors.descripcion }}</small>
      </div>

      <div class="mb-3">
        <label for="version" class="block mb-2">Versión</label>
        <InputNumber
          id="version"
          v-model="form.version"
          :class="{ 'p-invalid': errors.version }"
          :min="1"
          placeholder="Ej: 1"
          class="w-full"
        />
        <small class="p-error" v-if="errors.version">{{ errors.version }}</small>
      </div>

      <div class="mb-3">
        <label for="duracionMeses" class="block mb-2">Duración (meses)</label>
        <InputNumber
          id="duracionMeses"
          v-model="form.duracionMeses"
          :class="{ 'p-invalid': errors.duracionMeses }"
          :min="1"
          placeholder="Ej: 24"
          class="w-full"
        />
        <small class="p-error" v-if="errors.duracionMeses">{{ errors.duracionMeses }}</small>
      </div>

      <div class="mb-3">
        <label for="costo" class="block mb-2">Costo (Bs)</label>
        <InputNumber
          id="costo"
          v-model="form.costo"
          :class="{ 'p-invalid': errors.costo }"
          :min="0"
          :minFractionDigits="2"
          :maxFractionDigits="2"
          placeholder="Ej: 15000.00"
          class="w-full"
        />
        <small class="p-error" v-if="errors.costo">{{ errors.costo }}</small>
      </div>

      <div class="mb-3">
        <label for="fechaInicio" class="block mb-2">Fecha de Inicio</label>
        <DatePicker
          id="fechaInicio"
          v-model="form.fechaInicio"
          :class="{ 'p-invalid': errors.fechaInicio }"
          dateFormat="dd/mm/yy"
          placeholder="Seleccione una fecha"
          class="w-full"
        />
        <small class="p-error" v-if="errors.fechaInicio">{{ errors.fechaInicio }}</small>
      </div>

      <div class="mb-3">
        <label for="estado" class="block mb-2">Estado</label>
        <Select
          id="estado"
          v-model="form.estado"
          :options="estadosOptions"
          placeholder="Seleccione un estado"
          :class="{ 'p-invalid': errors.estado }"
          class="w-full"
        />
        <small class="p-error" v-if="errors.estado">{{ errors.estado }}</small>
      </div>

      <div class="flex gap-2 justify-end">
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
