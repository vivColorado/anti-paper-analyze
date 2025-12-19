<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { UploadOutlined, InboxOutlined } from '@ant-design/icons-vue';
import { message, Upload, type UploadProps } from 'ant-design-vue';

const router = useRouter();
const fileList = ref([]);

const { Dragger } = Upload;

const props = defineProps<{}>();

const handleUpload: UploadProps['customRequest'] = async (options) => {
  const { file, onSuccess, onError } = options;
  
  const formData = new FormData();
  formData.append('file', file as File);

  try {
    // Upload to backend
    const response = await fetch('http://localhost:3000/api/paper/upload', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Upload failed');
    }

    const data = await response.json();
    const fileUrl = data.file.url;
    
    message.success(`${(file as File).name} file uploaded successfully.`);
    
    if (onSuccess) {
      onSuccess("ok");
    }

    // Navigate to analyzer with the returned URL
    router.push({ name: 'analyze', query: { fileUrl: fileUrl } });
  } catch (err) {
    console.error(err);
    message.error('Upload failed.');
    if (onError) {
      onError(err as Error);
    }
  }
};

const beforeUpload: UploadProps['beforeUpload'] = (file) => {
  const isPDF = file.type === 'application/pdf';
  if (!isPDF) {
    message.error('You can only upload PDF file!');
  }
  return isPDF || Upload.LIST_IGNORE;
};
</script>

<template>
  <div class="upload-container flex flex-col items-center justify-center h-full p-8">
    <div class="w-full max-w-2xl">
      <h2 class="text-3xl font-bold mb-8 text-center text-gray-800">Upload Research Paper</h2>
      
      <Dragger
        v-model:fileList="fileList"
        name="file"
        :multiple="false"
        :customRequest="handleUpload"
        :beforeUpload="beforeUpload"
        :showUploadList="false"
        class="bg-white"
      >
        <p class="ant-upload-drag-icon">
          <InboxOutlined />
        </p>
        <p class="ant-upload-text">Click or drag PDF file to this area to upload</p>
        <p class="ant-upload-hint">
          Support for a single PDF upload. Strictly prohibit from uploading company data or other band files
        </p>
      </Dragger>
    </div>
  </div>
</template>

<style scoped>
.upload-container {
  min-height: 80vh;
}
</style>
