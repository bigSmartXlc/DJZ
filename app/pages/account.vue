<script lang="ts" setup>
const currentUser = useAuthUser();
</script>

<template>
  <div>
    <PageDescription description="This page should only be visible if user is connected" />
  </div>
</template>
