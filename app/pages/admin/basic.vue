<script lang="ts" setup>
import { onMounted } from 'vue'
import type { FormProps } from 'element-plus'
definePageMeta({
    middleware: ["admin-only"],
    layout: "admin-default",
});

const basicData = reactive({
    form: {
        name: "",
        logo: '',
        // content: '',
        font_size: 1,
        contacts: '',
        phone: '',
        font_family: "",
        faceBook: '',
        ins: ''
    },
    rules: {
        name: [{ required: true, message: "网站名称不能为空", trigger: "submit" }],
        logo: [{ required: true, message: "网站logo不能为空", trigger: "submit" }],
        contacts: [{ required: true, message: "联系人不能为空", trigger: "submit" }],
        phone: [{ required: true, message: "联系方式不能为空", trigger: "submit" }],
        faceBook: [{ required: true, message: "facebook链接不能为空", trigger: "submit" }],
        ins: [{ required: true, message: "ins链接不能为空", trigger: "submit" }]
    }
});
const { form, rules } = toRefs(basicData);
const loading = ref(false); // 加载状态
const { data, error } = await useFetch("/api/basic");
if (error) {
    console.log(error.value);
}
const { screenWidth } = useScreenWidth()
const labelPosition = ref<FormProps['labelPosition']>('left')
//监听屏幕宽度变化
watch(screenWidth, (newWidth) => {
    if (newWidth < 768) {
        labelPosition.value = 'top'
    } else {
        labelPosition.value = 'left'
    }
}, { immediate: true }) // 添加immediate选项

async function submitForm() {
    // form转换为formdata
    const formData = new FormData();
    for (const key in form.value) {
        formData.append(key, form.value[key]);
    }
    const data = await $fetch("/api/basic", {
        method: "POST",
        body: formData,
    });
    if (data.success) {
        ElMessage.success(data.msg);
    }
}
// 处理裁剪结果
const handleCropComplete = (file: Blob) => {
    // 将Blob转换为File对象（关键修改）
    const ext = file.type.split('/')[1] || 'png';
    const fileName = `upload_${Date.now()}.${ext}`;
    const fileObject = new File([file], fileName, { type: file.type });
    // 更新form中的logo为File对象
    form.value.logo = fileObject;
    // 更新预览图（使用对象URL）
}


onMounted(() => {
    if (data.value) {
        const { font_size, ...rest } = data.value;
        form.value = {
            ...rest,
            font_size: parseFloat(font_size), // 确保 font_size 是 number
        };
    }
    loading.value = false;
});
</script>

<template>
    <div>
        <!-- 表格数据 -->
        <el-form
ref="deptRef" v-loading="loading" :model="form" :rules="rules" label-width="192px"
            :label-position="labelPosition">
            <el-form-item label="站名" prop="name">
                <el-input v-model="form.name" placeholder="请输入网站名称" />
            </el-form-item>
            <el-form-item label="logo" prop="logo">
                <ClientOnly>
                    <CropperDialog :img-data="form.logo" :if-cropper="false" @crop-complete="handleCropComplete" />
                </ClientOnly>
            </el-form-item>
            <!-- <el-form-item label="站名字体" prop="font_family">
                <el-select v-model="form.font_family" placeholder="please select your zone">
                    <el-option label="默认" value="" />
                    <el-option label="庞门正道" value="Pangmen" />
                </el-select>
            </el-form-item> -->
            <el-form-item label="站名字号" prop="font_size">
                <el-input-number v-model="form.font_size" :precision="2" :step="0.01" :min="0.01" />
                <span style="margin-left: 9.6px">rem(/1rem)</span>
            </el-form-item>
            <el-form-item label="facebook链接" prop="faceBook">
                <el-input v-model="form.faceBook" placeholder="请输入facebook链接" />
            </el-form-item>
            <el-form-item label="ins链接" prop="ins">
                <el-input v-model="form.ins" placeholder="请输入ins链接" />
            </el-form-item>
            <el-form-item label="联系人" prop="contacts">
                <el-input v-model="form.contacts" placeholder="请输入联系人" />
            </el-form-item>
            <el-form-item label="联系方式" prop="phone">
                <el-input v-model="form.phone" placeholder="请输入联系方式" />
            </el-form-item>
            <!-- <el-form-item label="编辑器" prop="content">
                <Editor :content-data="form.content" @changeHtml="changeHtml" />
            </el-form-item> -->
            <el-form-item>
                <el-button type="primary" @click="submitForm">确 定</el-button>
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
