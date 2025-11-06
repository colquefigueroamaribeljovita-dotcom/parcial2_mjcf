<script setup lang="ts">
import { useRouter } from 'vue-router'
import { Button, Card } from 'primevue'

const router = useRouter()

function navigateTo(route: string) {
  router.push(route)
}
</script>

<template>
  <div>
    <div class="text-center mb-5">
      <h1 class="text-4xl font-bold mb-3">Sistema de Gestión de Postgrado USFX</h1>
      <p class="text-xl">Administración de programas de postgrado</p>
    </div>

    <div class="grid">
      <div class="col-12 md:col-6">
        <Card>
          <template #title>Niveles Académicos</template>
          <template #content>
            <p>Gestione los diferentes niveles académicos de postgrado.</p>
          </template>
          <template #footer>
            <Button
              label="Administrar"
              icon="pi pi-arrow-right"
              @click="navigateTo('/niveles-academicos')"
            />
          </template>
        </Card>
      </div>

      <div class="col-12 md:col-6">
        <Card>
          <template #title>Programas de Postgrado</template>
          <template #content>
            <p>Administre los programas académicos con información detallada.</p>
          </template>
          <template #footer>
            <Button label="Administrar" icon="pi pi-arrow-right" @click="navigateTo('/programas')" />
          </template>
        </Card>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
