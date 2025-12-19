<script setup lang="ts">
import { Tag, Card, TypographyTitle, TypographyParagraph } from 'ant-design-vue';

defineProps<{
  data: any;
}>();
</script>

<template>
  <div class="summary-panel space-y-4">
    <Card title="Paper Overview" class="shadow-sm">
      <TypographyTitle :level="4">{{ data.title }}</TypographyTitle>
      <div class="mb-4">
        <span class="font-semibold">Authors: </span>
        <span class="text-gray-600">{{ data.authors.join(', ') }}</span>
      </div>
      
      <div class="mb-4">
        <Tag v-for="keyword in data.keywords" :key="keyword" color="blue">{{ keyword }}</Tag>
      </div>

      <TypographyParagraph>
        <span class="font-semibold">Abstract Summary:</span>
        {{ data.summary }}
      </TypographyParagraph>
    </Card>

    <Card title="Key Findings" class="shadow-sm">
      <ul class="list-disc pl-5">
        <li v-for="finding in data.findings" :key="finding.id" class="mb-2">
          {{ finding.content }}
          <a href="#" class="text-blue-500 text-sm ml-2">(Page {{ finding.page }})</a>
        </li>
      </ul>
    </Card>

    <Card title="Core Concepts" class="shadow-sm">
      <div class="grid grid-cols-1 gap-4">
        <div v-for="concept in data.concepts" :key="concept.name" class="border p-3 rounded bg-gray-50">
          <div class="font-bold text-blue-700">{{ concept.name }}</div>
          <div class="text-sm text-gray-600">{{ concept.description }}</div>
        </div>
      </div>
    </Card>
  </div>
</template>
