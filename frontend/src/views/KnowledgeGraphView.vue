<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { Empty, Card } from 'ant-design-vue';

const nodes = ref([
  { id: '1', label: 'Transformer', type: 'concept', x: 400, y: 300 },
  { id: '2', label: 'Self-Attention', type: 'mechanism', x: 200, y: 200 },
  { id: '3', label: 'Multi-Head Attention', type: 'mechanism', x: 600, y: 200 },
  { id: '4', label: 'Encoder', type: 'component', x: 300, y: 400 },
  { id: '5', label: 'Decoder', type: 'component', x: 500, y: 400 },
  { id: '6', label: 'NLP', type: 'field', x: 400, y: 100 },
]);

const edges = ref([
  { source: '1', target: '2', label: 'uses' },
  { source: '1', target: '3', label: 'uses' },
  { source: '1', target: '4', label: 'contains' },
  { source: '1', target: '5', label: 'contains' },
  { source: '6', target: '1', label: 'application' },
]);

// Simple SVG rendering for demo
</script>

<template>
  <div class="p-6 h-full flex flex-col">
    <h2 class="text-2xl font-bold mb-4">Knowledge Graph</h2>
    <div class="flex-1 bg-white rounded-lg shadow border relative overflow-hidden">
      <svg width="100%" height="100%" viewBox="0 0 800 600">
        <!-- Edges -->
        <g>
          <line 
            v-for="(edge, index) in edges" 
            :key="index"
            :x1="nodes.find(n => n.id === edge.source)?.x"
            :y1="nodes.find(n => n.id === edge.source)?.y"
            :x2="nodes.find(n => n.id === edge.target)?.x"
            :y2="nodes.find(n => n.id === edge.target)?.y"
            stroke="#999"
            stroke-width="2"
          />
        </g>
        <!-- Nodes -->
        <g>
          <g 
            v-for="node in nodes" 
            :key="node.id" 
            class="cursor-pointer hover:opacity-80"
          >
            <circle 
              :cx="node.x" 
              :cy="node.y" 
              r="40" 
              :fill="node.type === 'concept' ? '#1890ff' : node.type === 'mechanism' ? '#52c41a' : '#faad14'"
            />
            <text 
              :x="node.x" 
              :y="node.y" 
              text-anchor="middle" 
              dy=".3em" 
              fill="white" 
              font-size="12"
            >
              {{ node.label }}
            </text>
          </g>
        </g>
      </svg>
      
      <div class="absolute bottom-4 right-4 bg-white p-4 rounded shadow border">
        <h4 class="font-bold mb-2">Legend</h4>
        <div class="flex items-center mb-1"><span class="w-3 h-3 rounded-full bg-blue-500 mr-2"></span> Concept</div>
        <div class="flex items-center mb-1"><span class="w-3 h-3 rounded-full bg-green-500 mr-2"></span> Mechanism</div>
        <div class="flex items-center"><span class="w-3 h-3 rounded-full bg-yellow-500 mr-2"></span> Component</div>
      </div>
    </div>
  </div>
</template>
