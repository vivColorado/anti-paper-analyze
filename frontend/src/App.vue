<script setup lang="ts">
import { Layout, LayoutContent } from 'ant-design-vue';
import HeaderBar from '@/components/Layout/HeaderBar.vue';
import Sidebar from '@/components/Layout/Sidebar.vue';
</script>

<template>
  <Layout class="min-h-screen">
    <HeaderBar />
    <Layout>
      <Sidebar />
      <LayoutContent class="p-6 bg-gray-50">
        <router-view></router-view>
      </LayoutContent>
    </Layout>
  </Layout>
</template>

<style>
/* Global styles override if needed */
</style>
