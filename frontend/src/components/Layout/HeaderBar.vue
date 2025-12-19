<script setup lang="ts">
import { LayoutHeader } from 'ant-design-vue';
import { h } from 'vue';
import { FileTextOutlined, UploadOutlined, BarChartOutlined, SettingOutlined } from '@ant-design/icons-vue';
import { Button, Space, TypographyTitle } from 'ant-design-vue';

</script>

<template>
  <LayoutHeader class="header flex items-center justify-between px-4 bg-white shadow-sm z-10" style="background: #fff; padding: 0 24px;">
    <div class="flex items-center">
      <div class="logo mr-4 flex items-center">
        <FileTextOutlined class="text-2xl text-blue-600 mr-2" />
        <span class="text-xl font-bold text-gray-800">Paper Analyzer</span>
      </div>
    </div>

    <div class="flex items-center">
      <Space>
        <Button type="primary" :icon="h(UploadOutlined)">Upload Paper</Button>
        <Button :icon="h(SettingOutlined)"></Button>
      </Space>
    </div>
  </LayoutHeader>
</template>

<style scoped>
.header {
  height: 64px;
  line-height: 64px;
}
</style>
