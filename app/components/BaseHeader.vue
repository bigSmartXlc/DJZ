<script lang="ts" setup>
import { Menu } from '@element-plus/icons-vue'
import { BasicInfo } from '~/composables/basicInfo'
const showMenu = ref(false);

const { basicInfo } = await BasicInfo()


const route = useRoute()
watch(() => route.path, () => {
  showMenu.value = false
})

const toggleMenu = () => {
  showMenu.value = !showMenu.value;
}

const isScrolled = ref(false);
// 滚动处理函数
const handleScroll = () => {
  isScrolled.value = window.scrollY > 0;
};
onMounted(() => {
  window.addEventListener('scroll', handleScroll);
});
</script>

<template>
  <header class="header" :class="{ scrolled: isScrolled }">
    <nav class="navbar">
      <div class="logo-container">
        <img :src="basicInfo.logo" alt="Logo" class="logo">
        <span class="logo-text">{{ basicInfo.name }}</span>
      </div>
      <el-icon class="toggle-icon" :size="40" color="#2f0f09" @click="toggleMenu">
        <Menu />
      </el-icon>
      <ul class="nav-links" :class="showMenu ? 'active' : ''">
        <NuxtLink to="/" class="nav_item">
          首页
        </NuxtLink>
        <NuxtLink to="/service" class="nav_item">
          服务介绍
        </NuxtLink>
        <NuxtLink to="/stories" class="nav_item">
          故事集
        </NuxtLink>
        <NuxtLink to="/notice" class="nav_item">
          通知
        </NuxtLink>
        <NuxtLink to="/contact" class="nav_item">
          联系我们
        </NuxtLink>
      </ul>
    </nav>
  </header>
</template>
<style lang="scss" scoped>
.header {
  background-color: transparent;
  padding: 0.5rem 1rem;
  height: 5rem;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  max-width: 100vw;
  box-sizing: border-box;
}

// 新增滚动后的样式
.header.scrolled {
  background-color: white !important;
  z-index: 999; // 确保在其他元素之上;
}

.navbar {
  height: 100%;
  display: flex;
  justify-content: space-between;

  .logo-container {
    display: flex;
    text-decoration: none !important;

    .logo {
      width: 5.3rem;
      height: 4rem;
    }

    .logo-text {
      display: inline-block;
      height: 4rem;
      margin-left: 1.1rem;
      line-height: 4rem;
      font-size: 3rem;
      font-family: Panmen;
      color: #2F0F09;
    }
  }
}


.nav-links {
  height: 4rem;
  line-height: 4rem;
  margin: 0;
  margin-right: 5rem;

  .nav_item {
    color: #2f0f09;
    text-decoration: none;
    font-weight: 700;
    display: inline;
    margin-left: 2.5rem;
    font-size: 1rem;
    font-weight: 700;
    //字间距
    letter-spacing: 3.2px;
  }
}

@media (max-width: 768px) {
  .navbar {
    .toggle-icon {
      display: inline-block !important;
    }

    .active {
      max-height: 280px !important; // 根据实际内容高度调整具体数值
    }

    .nav-links {
      position: absolute;
      top: 5rem;
      left: 0;
      padding: 0;
      background-color: #fff;
      width: 100vw;
      height: 280px;
      max-height: 0;
      overflow: hidden;
      transition: max-height .5s ease-in-out;
      margin: 0 auto;

      .nav_item {
        display: block !important;
        margin: 0.5rem auto;
        text-align: center;
      }
    }
  }
}

.toggle-icon {
  display: none;
  cursor: pointer;
}
</style>
