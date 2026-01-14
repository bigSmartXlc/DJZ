<script lang="ts" setup>
definePageMeta({
  middleware: ["guest-only"],
});

const currentUser = useAuthUser();
</script>

<template>
  <div>
    <PageDescription description="This page should only be accessible to guests." />
  </div>
</template>
