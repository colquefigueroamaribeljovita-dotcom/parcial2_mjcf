<script setup lang="ts">
import { Card } from 'primevue'
</script>

<template>
  <Card>
    <template #title>Acerca del Sistema</template>
    <template #content>
      <div class="mb-4">
        <h3 class="text-xl font-bold mb-2">Sistema de Gestión de Postgrado USFX</h3>
        <p>
          Plataforma web para la administración de programas de postgrado de la Universidad San
          Francisco Xavier de Chuquisaca.
        </p>
      </div>

      <div class="mb-4">
        <h3 class="text-xl font-bold mb-2">Tecnologías</h3>
        <div class="grid">
          <div class="col-12 md:col-6">
            <h4 class="font-bold mb-2">Frontend</h4>
            <ul>
              <li>Vue 3 + TypeScript</li>
              <li>PrimeVue</li>
              <li>Vue Router</li>
              <li>Axios</li>
            </ul>
          </div>
          <div class="col-12 md:col-6">
            <h4 class="font-bold mb-2">Backend</h4>
            <ul>
              <li>NestJS</li>
              <li>TypeORM</li>
              <li>PostgreSQL</li>
              <li>Swagger</li>
            </ul>
          </div>
        </div>
      </div>

      <div>
        <h3 class="text-xl font-bold mb-2">Funcionalidades</h3>
        <ul>
          <li>Gestión de niveles académicos</li>
          <li>Administración de programas de postgrado</li>
          <li>Control de versiones y costos</li>
          <li>Gestión de estados de programas</li>
        </ul>
      </div>
    </template>
  </Card>
</template>

<style scoped></style>
