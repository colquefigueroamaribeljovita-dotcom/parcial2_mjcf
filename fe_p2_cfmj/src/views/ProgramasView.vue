<template>
  <div class="programas-view">
    <ProgramaList v-if="!isFormVisible" ref="listRef" />
    <ProgramaSave v-else @saved="onSaved" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import ProgramaList from '@/components/programa/ProgramaList.vue'
import ProgramaSave from '@/components/programa/ProgramaSave.vue'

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
.programas-view {
  min-height: calc(100vh - 200px);
}
</style>
