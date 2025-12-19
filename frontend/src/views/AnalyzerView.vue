<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import PDFViewer from '@/components/PDFViewer/PDFViewer.vue';
import SummaryPanel from '@/components/Analysis/SummaryPanel.vue';
import { mockAnalysisResult } from '@/services/mockData';
import { Empty } from 'ant-design-vue';

const route = useRoute();
const fileUrl = ref<string>('');

onMounted(() => {
  if (route.query.fileUrl) {
    fileUrl.value = route.query.fileUrl as string;
  }
});
</script>

<template>
  <div class="analyzer-view h-full flex flex-col">
    <div v-if="fileUrl" class="flex-1 flex gap-4">
      <!-- Left: PDF Viewer -->
      <div class="w-1/2 bg-white rounded-lg shadow p-4 overflow-hidden flex flex-col">
        <h3 class="text-lg font-semibold mb-2">Document Viewer</h3>
        <div class="flex-1 overflow-auto bg-gray-100 rounded">
          <PDFViewer :url="fileUrl" />
        </div>
      </div>

      <!-- Right: Analysis Panel -->
      <div class="w-1/2 bg-white rounded-lg shadow p-4 overflow-auto">
        <h3 class="text-lg font-semibold mb-2">Analysis Results</h3>
        <SummaryPanel :data="mockAnalysisResult" />
      </div>
    </div>
    
    <div v-else class="flex items-center justify-center h-full">
      <Empty description="No paper selected. Please upload a PDF." />
    </div>
  </div>
</template>

<style scoped>
.analyzer-view {
  height: calc(100vh - 120px); /* Adjust based on header/padding */
}
</style>
