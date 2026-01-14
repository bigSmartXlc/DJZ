<script lang="ts" setup>
import type { FormProps } from 'element-plus'
definePageMeta({
    middleware: ["admin-only"],
    layout: "admin-default",
});


// 添加上传相关状态
const uploading = ref(false);
const uploadError = ref();


interface RowItem {
    title?: string;
    image?: string;
    content?: string;
    date?: string;
}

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
    image_en1?: string;
    image_en2?: string;
    notices?: RowItem[];
}
const formdef = ref()
const deptRef = ref()
const basicData = reactive({
    allForm: {} as FormItem,
    rules: {
        name: [{ required: true, message: "通知标题不能为空", trigger: "submit" }],
        title: [{ required: true, message: "标题不能为空", trigger: "submit" }],
        image: [{ required: true, message: "配图不能为空", trigger: "submit" }],
        content: [{ required: true, message: "通知内容不能为空", trigger: "submit" }]
    },
    itemForm: {
        title: "",
        image: '',
        date: '',
        content: ''
    },
});
const { allForm, rules, itemForm } = toRefs(basicData);
const loading = ref(false); // 加载状态
const { data, error } = await useFetch("/api/page4");
if (error.value) {
    ElMessage.error(error.value.message);
}
allForm.value = await replaceAll(data.value); // 初始化 form 为服务端返回的数据，确保客户端和服务端数据一致
loading.value = false;

//单独上传图片
async function beforeUpload(file: Blob, name?: string) {
    if (!file) return;
    uploading.value = true;
    uploadError.value = null;
    try {
        const formData = new FormData();
        formData.append('files', file);
        // 改用原生fetch API
        const response = await fetch('/api/uploadImage', {
            method: 'POST',
            body: formData
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        if (name) {
            allForm.value[name] = `/uploads/${result.files[0].savedPath}`;
        } else {
            itemForm.value.image = `/uploads/${result.files[0].savedPath}`;
        }

    } catch (err) {
        uploadError.value = '文件上传失败: ' + err.message;
    } finally {
        uploading.value = false;
    }
}
// 处理裁剪结果
const handleCropComplete = (file: Blob, _FieldName: string, _index?: number) => {
    // 将Blob转换为File对象（关键修改）
    const ext = file.type.split('/')[1] || 'png';
    const fileName = `upload_${Date.now()}.${ext}`;
    const fileObject = new File([file], fileName, { type: file.type });
    beforeUpload(fileObject, _FieldName);
}

//替换字符串
async function replaceAll(data) {
    // 遍历item对象
    Object.keys(data).forEach((key: string) => {
        // 遍历item对象的属性,如果属性名中包含'font_size',那么把他的属性值改为数字
        if (key.includes('font_size')) {
            data[key] = parseFloat(data[key]);
        }
    })
    return data;
}
async function submitForm() {
    deptRef.value.validate(async (valid) => {
        const jsonData = JSON.stringify(allForm.value, null, 2);
        if (valid) {
            const data = await $fetch("/api/page4", {
                method: "POST",
                body: jsonData,
            });
            if (data.success) {
                const newData = await $fetch("/api/page4");
                const finalData = await replaceAll(newData)
                allForm.value = finalData;
                ElMessage.success(data.msg);
            }
        } else {
            ElMessage.error('请填写完整信息');
        }
    });
}



const dialogFormVisible = ref(false);
const changeHtml = (value: string) => {
    itemForm.value.content = value
}
const dialogTitle = ref('新增通知')
const openDialog = (row?) => {
    dialogFormVisible.value = true;
    if (row) {
        itemForm.value = JSON.parse(JSON.stringify(row));
        dialogTitle.value = `修改${row.title}`
    } else {
        itemForm.value = {
            title: "",
            image: '',
            date: '',
            content: ''
        }
        dialogTitle.value = '新增通知'
    }
}


function getCurrentDate(): string {
    const today = new Date();
    const year = today.getFullYear();                   // 年份
    const month = String(today.getMonth() + 1).padStart(2, '0'); // 月份补零
    const day = String(today.getDate()).padStart(2, '0');       // 日期补零

    return `${year}/${month}/${day}`;
}

const handleAddItem = () => {
    //校验
    formdef.value.validate((valid) => {
        if (valid) {
            if (dialogTitle.value.includes('新增')) {
                //查重
                if (allForm.value.notices.some(item => item.title === itemForm.value.title)) {
                    ElMessage.error('已存在同名通知')
                    return
                } else {
                    itemForm.value.date = getCurrentDate()
                    allForm.value.notices.unshift(itemForm.value)
                }
            } else {
                allForm.value.notices = allForm.value.notices.map(item => {
                    if (item.title === itemForm.value.title) {
                        itemForm.value.date = getCurrentDate()
                        item = itemForm.value
                    }
                    return item
                })
            }
            submitForm()
            dialogFormVisible.value = false;
        } else {
            ElMessage.error('请填写完整信息')
        }
    })
}

const remove = (row) => {
    allForm.value.notices = allForm.value.notices.filter((item) => {
        if (item.title !== row.title) {
            return item
        }
    })
    submitForm()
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
}, { immediate: true })
</script>

<template>
    <div class="demo-collapse">
        <el-form ref="deptRef" :model="allForm" :rules="rules" label-width="10rem" :label-position="labelPosition">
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
            <el-form-item>
                <el-button type="primary" @click="submitForm()">确 定</el-button>
            </el-form-item>
            <el-form-item label="通知">
                <el-button type="success" @click="openDialog()">
                    新增通知
                </el-button>
                <el-table
:data="allForm.notices" :border="false" :preserve-expanded-content="false"
                    style="width: 100%">
                    <el-table-column label="通知标题" prop="title" />
                    <el-table-column label="配图" prop="image">
                        <template #default="scope">
                            <el-image style="width: 150px; height: 100px" :src="scope.row.image" fit="contain" />
                        </template>
                    </el-table-column>
                    <el-table-column label="内容" prop="content" />
                    <el-table-column fixed="right" label="操作" min-width="120">
                        <template #default="scope">
                            <el-button type="primary" size="small" @click="openDialog(scope.row)">编辑</el-button>
                            <el-button type="danger" size="small" @click="remove(scope.row)">删除</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </el-form-item>
        </el-form>
        <!-- 新增和修改弹框 -->
        <el-dialog v-model="dialogFormVisible" :title="dialogTitle" width="100%">
            <el-form ref="formdef" :model="itemForm" :rules="rules">
                <el-form-item label="标题" prop="title">
                    <el-input v-model="itemForm.title" />
                </el-form-item>
                <el-form-item label="图标" prop="image">
                    <CropperDialog
:img-data="itemForm.image" :if-cropper="false" :img-size="[100, 100]"
                        @crop-complete="(file) => beforeUpload(file)" />
                </el-form-item>
                <el-form-item label="内容" prop="content">
                    <BascEditor :content-data="itemForm.content" @change-html="changeHtml" />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleAddItem()">确 定</el-button>
                </el-form-item>
            </el-form>
        </el-dialog>
    </div>
</template>
<style lang="scss" scoped>
.table_container {
    width: 100%;
    max-width: calc(100vw - 30px);
}
</style>
