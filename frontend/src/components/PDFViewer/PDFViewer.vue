<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import * as pdfjsLib from 'pdfjs-dist';
// @ts-ignore
import pdfWorker from 'pdfjs-dist/build/pdf.worker.mjs?url';

// Set worker source
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

const props = defineProps<{
  url: string;
}>();

const canvasRef = ref<HTMLCanvasElement | null>(null);
const currentPage = ref(1);
const totalPages = ref(0);
const scale = ref(1.0);
const error = ref<string | null>(null);
let pdfDoc: any = null;

const renderPage = async (num: number) => {
  if (!pdfDoc || !canvasRef.value) return;

  try {
    const page = await pdfDoc.getPage(num);
    const viewport = page.getViewport({ scale: scale.value });
    const canvas = canvasRef.value;
    const context = canvas.getContext('2d');

    if (!context) return;

    canvas.height = viewport.height;
    canvas.width = viewport.width;

    const renderContext = {
      canvasContext: context,
      viewport: viewport,
    };

    await page.render(renderContext).promise;
  } catch (err: any) {
    console.error('Error rendering page:', err);
    error.value = 'Error rendering page: ' + err.message;
  }
};

const loadPdf = async (url: string) => {
  error.value = null;
  try {
    const loadingTask = pdfjsLib.getDocument(url);
    pdfDoc = await loadingTask.promise;
    totalPages.value = pdfDoc.numPages;
    renderPage(currentPage.value);
  } catch (err: any) {
    console.error('Error loading PDF:', err);
    error.value = 'Error loading PDF: ' + err.message;
  }
};

watch(() => props.url, (newUrl) => {
  if (newUrl) {
    loadPdf(newUrl);
  }
});

onMounted(() => {
  if (props.url) {
    loadPdf(props.url);
  }
});

const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--;
    renderPage(currentPage.value);
  }
};

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++;
    renderPage(currentPage.value);
  }
};
</script>

<template>
  <div class="pdf-viewer flex flex-col items-center">
    <div v-if="error" class="text-red-500 mb-4">{{ error }}</div>
    <div class="controls mb-4 flex gap-4">
      <button 
        @click="prevPage" 
        :disabled="currentPage <= 1"
        class="px-4 py-2 bg-blue-500 text-white rounded disabled:bg-gray-300"
      >
        Previous
      </button>
      <span class="py-2">Page {{ currentPage }} of {{ totalPages }}</span>
      <button 
        @click="nextPage" 
        :disabled="currentPage >= totalPages"
        class="px-4 py-2 bg-blue-500 text-white rounded disabled:bg-gray-300"
      >
        Next
      </button>
    </div>
    <div class="canvas-container border shadow-lg">
      <canvas ref="canvasRef"></canvas>
    </div>
  </div>
</template>

<style scoped>
.canvas-container {
  max-width: 100%;
  overflow: auto;
}
</style>
