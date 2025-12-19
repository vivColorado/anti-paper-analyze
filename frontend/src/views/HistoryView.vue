<script setup lang="ts">
import { List, ListItem, ListItemMeta, Tag, Button } from 'ant-design-vue';
import { FilePdfOutlined, ClockCircleOutlined, RightOutlined } from '@ant-design/icons-vue';

const history = [
  {
    id: 1,
    title: 'Attention Is All You Need',
    date: '2023-12-19 14:30',
    tags: ['NLP', 'Transformer'],
    status: 'Completed'
  },
  {
    id: 2,
    title: 'BERT: Pre-training of Deep Bidirectional Transformers',
    date: '2023-12-18 09:15',
    tags: ['NLP', 'BERT'],
    status: 'Completed'
  },
  {
    id: 3,
    title: 'Deep Residual Learning for Image Recognition',
    date: '2023-12-15 16:45',
    tags: ['CV', 'ResNet'],
    status: 'Completed'
  },
  {
    id: 4,
    title: 'Generative Adversarial Nets',
    date: '2023-12-10 11:20',
    tags: ['GAN', 'Generative'],
    status: 'Analysis Failed'
  }
];
</script>

<template>
  <div class="p-6">
    <h2 class="text-2xl font-bold mb-6">Analysis History</h2>
    
    <div class="bg-white rounded-lg shadow">
      <List item-layout="horizontal" :data-source="history">
        <template #renderItem="{ item }">
          <ListItem class="hover:bg-gray-50 transition-colors cursor-pointer px-6 py-4">
            <template #actions>
              <Button type="link" v-if="item.status === 'Completed'">View Analysis</Button>
              <Tag v-else color="red">Failed</Tag>
            </template>
            
            <ListItemMeta>
              <template #title>
                <a href="#" class="text-lg font-medium text-blue-600">{{ item.title }}</a>
              </template>
              <template #description>
                <div class="flex items-center gap-4 mt-1">
                  <span class="text-gray-500 flex items-center">
                    <ClockCircleOutlined class="mr-1" /> {{ item.date }}
                  </span>
                  <div class="flex gap-1">
                    <Tag v-for="tag in item.tags" :key="tag">{{ tag }}</Tag>
                  </div>
                </div>
              </template>
              <template #avatar>
                <div class="w-12 h-12 bg-red-100 rounded flex items-center justify-center text-red-500">
                  <FilePdfOutlined class="text-2xl" />
                </div>
              </template>
            </ListItemMeta>
          </ListItem>
        </template>
      </List>
    </div>
  </div>
</template>
