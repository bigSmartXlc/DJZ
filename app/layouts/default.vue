<template>
  <div class="min-h-screen flex flex-col">
    <BaseHeader />
    <main class="container">
      <slot />
    </main>
    <BaseFooter />
  </div>
</template>
<style lang="scss" scoped>
.container {
  min-height: calc(100vh - 229px);
  width: 100%;
  margin: 0 auto;
}
</style>
