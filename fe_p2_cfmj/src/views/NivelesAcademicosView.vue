<template>
  <div class="niveles-academicos-view">
    <NivelAcademicoList v-if="!isFormVisible" ref="listRef" />
    <NivelAcademicoSave v-else @saved="onSaved" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import NivelAcademicoList from '@/components/nivel-academico/NivelAcademicoList.vue'
import NivelAcademicoSave from '@/components/nivel-academico/NivelAcademicoSave.vue'

const route = useRoute()
const listRef = ref()

const isFormVisible = computed(() => {
  return route.query.action === 'create' || route.query.action === 'edit'
})

const onSaved = () => {
  if (listRef.value) {
    listRef.value.loadData()
  }
}

watch(
  () => route.query,
  () => {
    if (!isFormVisible.value && listRef.value) {
      listRef.value.loadData()
    }
  },
)
</script>

<style scoped>
.niveles-academicos-view {
  min-height: calc(100vh - 200px);
}
</style>
