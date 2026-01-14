<script lang="ts" setup>
const { me } = useAuth();

// 在服务端获取用户信息
const currentUser = await me();
</script>

<template>
  <div>
    <PageDescription description="This page should only be visible if user is connected" />
  </div>
</template>
