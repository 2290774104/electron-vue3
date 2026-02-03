<template>
  <div>设置</div>
  <div @click="handleBack">返回</div>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router';

const router = useRouter();

const handleBack = () => {
  router.back();
};
</script>

<style lang="scss" scoped></style>
