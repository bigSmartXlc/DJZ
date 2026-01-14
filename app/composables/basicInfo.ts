// composables/basicInfo.ts
export const BasicInfo = async () => {
  // 使用useAsyncData获取数据
  const { data: basicInfo, error } = await useAsyncData('basicInfo', () => {
    return $fetch("/api/basic")
  }, {
    // 仅在服务器端获取一次数据
    server: true,
    // 客户端不延迟获取数据
    lazy: false
  })

  if (error.value) {
    console.error('获取基本信息失败:', error.value)
  }

  return { basicInfo }
}