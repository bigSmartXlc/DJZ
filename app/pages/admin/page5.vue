<script lang="ts" setup>
import type { FormProps } from 'element-plus'
definePageMeta({
  middleware: ["admin-only"],
  layout: "admin-default",
});
const deptRef = ref()
const { screenWidth } = useScreenWidth()
const labelPosition = ref<FormProps['labelPosition']>('left')
//监听屏幕宽度变化
watch(screenWidth, (newWidth) => {
  if (newWidth < 768) {
    labelPosition.value = 'top'
  } else {
    labelPosition.value = 'left'
  }
}, { immediate: true })
interface FormItem {
  id: number;
  name: string;
  name_en?: string;
  name_font_family: string;
  name_font_size: number;
  name_font_weight: number;
  name_color?: string;
  content?: string;
  content_color?: string;
  content_font_family?: string;
  content_font_size?: number;
  content_font_weight?: number;
  page_bg?: string;
  image?: string;
  map?: string;
  pass?: string;
  email?: string;
  zipCode?: string;
  address?: string;
  qrCode?: string;
  mail_content?: string;
}
const basicData = reactive({
  allForm: {} as FormItem,
  rules: {
    name: [{ required: true, message: "网站名称不能为空", trigger: "submit" }],
    image: [{ required: true, message: "网站logo不能为空", trigger: "submit" }],
    map: [{ required: true, message: "地图不能为空", trigger: "submit" }],
    email: [{ required: true, message: "邮箱不能为空", trigger: "submit" }],
    zipCode: [{ required: true, message: "邮编不能为空", trigger: "submit" }],
    address: [{ required: true, message: "地址不能为空", trigger: "submit" }],
    qrCode: [{ required: true, message: "公众号二维码不能为空", trigger: "submit" }],
    content: [{ required: true, message: "内容不能为空", trigger: "submit" }]
  }
});
const { allForm, rules } = toRefs(basicData);
const loading = ref(false); // 加载状态
const { data, error } = await useFetch("/api/page5");
if (error.value) {
  console.log(error.value);
}
if (data.value) {
  const { name_font_size, content_font_size, ...rest } = data.value;
  allForm.value = {
    ...rest,
    name_font_size: parseFloat(name_font_size), // 确保 font_size 是 number
    content_font_size: parseFloat(content_font_size), // 确保 font_size 是 number
  };
}
loading.value = false;
async function submitForm() {
  deptRef.value.validate(async (valid) => {
    if (valid) {
      // form转换为formdata
      const formData = new FormData();
      for (const key in allForm.value) {
        formData.append(key, allForm.value[key]);
      }
      const data = await $fetch("/api/page5", {
        method: "POST",
        body: formData,
      });
      if (data.success) {
        ElMessage.success(data.msg);
      }
    } else {
      ElMessage.error("请填写完整信息");
    }
  });
}
// 处理裁剪结果
const handleCropComplete = (file: Blob, key: string) => {
  // 将Blob转换为File对象（关键修改）
  const ext = file.type.split('/')[1] || 'png';
  const fileName = `upload_${Date.now()}.${ext}`;
  const fileObject = new File([file], fileName, { type: file.type });
  // 更新form中的logo为File对象
  allForm.value[key] = fileObject;
  // 更新预览图（使用对象URL）
}


const changeHtml = (value: string) => {
  allForm.value.mail_content = value
}

</script>

<template>
  <div>
    <!-- 表格数据 -->
    <el-form
ref="deptRef" v-loading="loading" :model="allForm" :rules="rules" label-width="192px"
      :label-position="labelPosition">
      <el-form-item label="部分标题" prop="name">
        <el-input v-model="allForm.name" placeholder="请输入部分标题" />
      </el-form-item>
      <el-form-item label="标题配图" prop="image">
        <ClientOnly>
          <CropperDialog
:img-data="allForm.image" :if-cropper="true" :img-size="[500, 300]"
            @crop-complete="(file) => handleCropComplete(file, 'image')" />
        </ClientOnly>
      </el-form-item>
      <el-form-item label="标题字号" prop="name_font_size">
        <el-input-number v-model="allForm.name_font_size" :precision="2" :step="0.01" :min="0.01" />
        <span style="margin-left: 0.5rem">rem(/19.2px)</span>
      </el-form-item>
      <el-form-item label="标题颜色" prop="name_color">
        <el-color-picker v-model="allForm.name_color" />
      </el-form-item>
      <el-form-item label="页面底图" prop="page_bg">
        <ClientOnly>
          <CropperDialog
:img-data="allForm.page_bg" :if-cropper="true" :img-size="[500, 300]"
            @crop-complete="(file) => handleCropComplete(file, 'page_bg')" />
        </ClientOnly>
      </el-form-item>
      <el-form-item label="内容" prop="content">
        <el-input v-model="allForm.content" type="textarea" :rows="4" placeholder="请输入内容" />
      </el-form-item>
      <el-form-item label="内容字号" prop="content_font_size">
        <el-input-number v-model="allForm.content_font_size" :precision="2" :step="0.01" :min="0.01" />
        <span style="margin-left: 0.5rem">rem(/19.2px)</span>
      </el-form-item>
      <el-form-item label="内容颜色" prop="content_color">
        <el-color-picker v-model="allForm.content_color" />
      </el-form-item>
      <el-form-item label="地图" prop="map">
        <ClientOnly>
          <CropperDialog
:img-data="allForm.map" :if-cropper="true" :img-size="[500, 300]"
            @crop-complete="(file) => handleCropComplete(file, 'map')" />
        </ClientOnly>
      </el-form-item>
      <el-form-item label="公众号二维码" prop="qrCode">
        <ClientOnly>
          <CropperDialog
:img-data="allForm.qrCode" :if-cropper="false" :img-size="[200, 200]"
            @crop-complete="(file) => handleCropComplete(file, 'qrCode')" />
        </ClientOnly>
      </el-form-item>
      <el-form-item label="邮箱" prop="email">
        <el-input v-model="allForm.email" placeholder="请输入邮箱" />
      </el-form-item>
      <el-form-item label="邮箱POP3/SMTP服务码" prop="pass">
        <el-input v-model="allForm.pass" placeholder="接收邮件必填" />
      </el-form-item>
      <el-form-item label="地址" prop="address">
        <el-input v-model="allForm.address" placeholder="请输入地址" />
      </el-form-item>
      <el-form-item label="邮编" prop="zipCode">
        <el-input v-model="allForm.zipCode" placeholder="请输入邮编" />
      </el-form-item>
      <el-form-item label="读者信" prop="mail_content">
        <ClientOnly>
          <BascEditor :content-data="allForm.mail_content" @change-html="changeHtml" />
        </ClientOnly>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="submitForm()">确 定</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>
<style lang="scss" scoped>
.table_container {
  width: 100%;
  max-width: calc(100vw - 1.5625rem);
}
</style>
