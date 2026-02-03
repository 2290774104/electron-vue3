<template>
  <div class="page">
    <span @click="goSetting">去设置</span>
  </div>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router';

const router = useRouter();

const goSetting = () => {
  router.push('/setting');
};
</script>

<style lang="scss" scoped>
.page {
  height: 100%;
  width: 100%;
}
</style>
