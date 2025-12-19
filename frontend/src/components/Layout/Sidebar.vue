<script setup lang="ts">
import { LayoutSider, Menu, MenuItem } from 'ant-design-vue';
import { 
  DashboardOutlined, 
  FileTextOutlined, 
  NodeIndexOutlined, 
  PieChartOutlined,
  HistoryOutlined 
} from '@ant-design/icons-vue';
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';

const collapsed = ref(false);
const router = useRouter();
const route = useRoute();
const selectedKeys = ref<string[]>([route.name as string || 'upload']);

const handleMenuClick = (e: { key: string }) => {
  router.push({ name: e.key });
};
</script>

<template>
  <LayoutSider v-model:collapsed="collapsed" collapsible theme="light" class="shadow-sm">
    <Menu v-model:selectedKeys="selectedKeys" theme="light" mode="inline" @click="handleMenuClick">
      <MenuItem key="upload">
        <template #icon>
          <FileTextOutlined />
        </template>
        <span>Upload</span>
      </MenuItem>
      <MenuItem key="analyze">
        <template #icon>
          <DashboardOutlined />
        </template>
        <span>Analysis</span>
      </MenuItem>
      <MenuItem key="graph">
        <template #icon>
          <NodeIndexOutlined />
        </template>
        <span>Knowledge Graph</span>
      </MenuItem>
      <MenuItem key="gallery">
        <template #icon>
          <PieChartOutlined />
        </template>
        <span>Card Gallery</span>
      </MenuItem>
      <MenuItem key="history">
        <template #icon>
          <HistoryOutlined />
        </template>
        <span>History</span>
      </MenuItem>
    </Menu>
  </LayoutSider>
</template>
