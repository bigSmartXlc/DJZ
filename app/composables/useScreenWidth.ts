// composables/useScreenWidth.ts
import { useState } from '#app'
import { onMounted, onUnmounted } from 'vue'

export const useScreenWidth = () => {
  // 创建全局响应式状态（自动持久化）
  const screenWidth = useState<number>('screenWidth', () => 0)
  // 防抖函数（优化频繁触发）
  const debounce = (fn: () => void, delay = 50) => {
    let timer: NodeJS.Timeout
    return () => {
      clearTimeout(timer)
      timer = setTimeout(fn, delay)
    }
  }

  // 窗口调整事件处理
  const handleResize = debounce(() => {
    screenWidth.value = window.innerWidth
  })

  // 生命周期监听
  onMounted(() => {
    if (typeof window !== 'undefined') {
      screenWidth.value = window.innerWidth // 初始值
      window.addEventListener('resize', handleResize)
    }
  })

  onUnmounted(() => {
    window.removeEventListener('resize', handleResize)
  })

  return { screenWidth }
}