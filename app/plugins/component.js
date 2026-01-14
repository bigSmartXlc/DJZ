import { defineNuxtPlugin } from '#app'
// 原有 VueCropper 相关导入
import VueCropper from 'vue-cropper'

import VueDOMPurifyHTML from 'vue-dompurify-html'
import BaseEditor from '~/components/BaseEditor.vue' // 导入你的 Editor 组件
import 'vue-cropper/dist/index.css'

export default defineNuxtPlugin({
  mode: 'client', // 仅客户端执行
  setup(nuxtApp) {
    nuxtApp.vueApp.use(VueDOMPurifyHTML)
    // 注册 VueCropper（原有逻辑）
    nuxtApp.vueApp.use(VueCropper)
    // 新增：注册 Editor 组件
    nuxtApp.vueApp.component('BaseEditor', BaseEditor)
  }
})