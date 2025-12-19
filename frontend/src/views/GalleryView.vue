<script setup lang="ts">
import { Card, Tag } from 'ant-design-vue';

const cards = [
  {
    id: 1,
    title: 'Self-Attention Mechanism',
    type: 'Concept',
    content: 'Self-attention, sometimes called intra-attention, is an attention mechanism relating different positions of a single sequence in order to compute a representation of the sequence.',
    tags: ['Deep Learning', 'NLP'],
    color: 'blue'
  },
  {
    id: 2,
    title: 'Transformer Architecture',
    type: 'Architecture',
    content: 'The Transformer is the first transduction model relying entirely on self-attention to compute representations of its input and output without using sequence-aligned RNNs or convolution.',
    tags: ['Model', 'Innovation'],
    color: 'purple'
  },
  {
    id: 3,
    title: 'Training Efficiency',
    type: 'Finding',
    content: 'Experiments on two machine translation tasks show these models to be superior in quality while being more parallelizable and requiring significantly less time to train.',
    tags: ['Performance', 'Results'],
    color: 'green'
  },
  {
    id: 4,
    title: 'Positional Encoding',
    type: 'Method',
    content: 'Since our model contains no recurrence and no convolution, in order for the model to make use of the order of the sequence, we must inject some information about the relative or absolute position of the tokens.',
    tags: ['Technique', 'Math'],
    color: 'orange'
  }
];
</script>

<template>
  <div class="p-6">
    <h2 class="text-2xl font-bold mb-6">Knowledge Card Gallery</h2>
    
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <Card 
        v-for="card in cards" 
        :key="card.id" 
        hoverable 
        class="shadow-sm hover:shadow-md transition-shadow"
      >
        <template #title>
          <div class="flex items-center justify-between">
            <span>{{ card.title }}</span>
            <Tag :color="card.color">{{ card.type }}</Tag>
          </div>
        </template>
        
        <p class="text-gray-600 mb-4 h-24 overflow-hidden">
          {{ card.content }}
        </p>
        
        <div class="flex flex-wrap gap-2 mt-auto">
          <Tag v-for="tag in card.tags" :key="tag" class="text-xs">{{ tag }}</Tag>
        </div>
      </Card>
    </div>
  </div>
</template>
