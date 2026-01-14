<script lang="ts" setup>
import type { CollapseModelValue, FormInstance, FormProps  } from 'element-plus'


definePageMeta({
    middleware: ["admin-only"],
    layout: "admin-default",
});


interface RowItem {
    id: number;
    name?: string;
    title?: string;
    date?: string;
    content?: string;
    desc?: string;
    image?: string;
    name_font_size?: number;
    desc_font_size?: number;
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
    rows?: RowItem[];
}

const submitLoading = ref(false);
// 添加上传相关状态
const uploading = ref(false);
const uploadError = ref();
//单独上传图片
async function beforeUpload(file: Blob, part: number, FieldName: string, index?: number) {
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
        allForm.value[part]['rows'][index][FieldName] = `/uploads/${result.files[0].savedPath}`;

    } catch (err) {
        uploadError.value = '文件上传失败: ' + err.message;
    } finally {
        uploading.value = false;
    }
}

const deptRefs = Array.from({ length: 6 }, () => ref<FormInstance>());

const basicData = reactive<{ allForm: FormItem[]; rules: object }>({
    allForm: [],
    rules: {
        name: [{ required: true, message: "标题不能为空", trigger: "submit" }],
        image: [{ required: true, message: "图片不能为空", trigger: "submit" }],
        content: [{ required: true, message: "内容不能为空", trigger: "submit" }],
    }
});
const { allForm, rules } = toRefs(basicData);
const loading = ref(false); // 加载状态
const { data, error } = await useFetch("/api/page1");
if (error.value) {
    ElMessage.error(error.value.message);
}
//遍历data
const initData = await replaceAll(data.value)
allForm.value = initData; // 初始化 form 为服务端返回的数据，确保客户端和服务端数据一致
loading.value = false;
//第一部分
// 处理裁剪结果
const handleCropComplete = (file: Blob, part: number, FieldName: string, _index?: number) => {
    // 将Blob转换为File对象（关键修改）
    const ext = file.type.split('/')[1] || 'png';
    const fileName = `upload_${Date.now()}.${ext}`;
    const fileObject = new File([file], fileName, { type: file.type });
    allForm.value[part][FieldName] = fileObject;
}
//替换字符串
async function replaceAll(data): Promise<FormItem[]> {
    return data.map((item: object) => {
        // 遍历item对象
        Object.keys(item).forEach((key: string) => {
            // 遍历item对象的属性,如果属性名中包含'font_size',那么把他的属性值改为数字
            if (key.includes('font_size')) {
                item[key] = parseFloat(item[key]);
            }
        })
        // 强制转换为 FormItem 类型（假设结构是正确的）
        return item as FormItem;
    });
}
async function submitForm(part: number) {
    deptRefs[part].value.validate(async (valid, fields) => {
        if (valid) {
            submitLoading.value = true;
            const formData = new FormData();
            formData.append('part', part.toString());
            for (const key in allForm.value[part]) {
                if (key === 'rows') {
                    formData.append('rows', JSON.stringify(allForm.value[part][key]));
                } else {
                    formData.append(key, allForm.value[part][key]);
                }
            }
            const data = await $fetch("/api/page1", {
                method: "POST",
                body: formData,
            });
            if (data.success) {
                ElMessage.success(data.msg);
                const newData = await $fetch("/api/page1");
                const finalData = await replaceAll(newData)
                allForm.value = finalData;
            }
            submitLoading.value = false;
        } else {
            console.log('error submit!', fields)
        }
    });
    // form转换为formdata
}

const activeNames = ref(['1'])
const handleChange = (val: CollapseModelValue) => {
    console.log(val)
}


const removeDomain = (index: number, part: number) => {
    allForm.value[part].rows.splice(index, 1);
}
function generateUniqueId() {
    const timestamp = Date.now(); // 当前时间戳
    const randomNum = Math.floor(Math.random() * 10000); // 生成一个 0-9999 的随机数
    return parseInt(`${timestamp}${randomNum}`); // 拼接并转成数字
}
const addProject = (part) => {
    if (part === 4) {
        allForm.value[4].rows.push({
            id: generateUniqueId(),
            name: '',
            desc: '',
            image: '',
            name_font_size: 1,
            desc_font_size: 0.8,
        })
    } else if (part === 5) {
        allForm.value[5].rows.push({
            id: generateUniqueId(),
            title: '',
            date: '',
            content: '',
        })
    }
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

</script>

<template>
    <div>
        <div v-loading="submitLoading" class="demo-collapse">
            <el-collapse v-model="activeNames" v-loading="uploading" accordion @change="handleChange">
                <el-collapse-item title="首页展示" name="1">
                    <el-form
:ref="deptRefs[0]" :model="allForm[0]" :rules="rules" label-width="10rem"
                        :label-position="labelPosition">
                        <el-form-item label="部分标题" prop="name">
                            <el-input v-model="allForm[0].name" placeholder="请输入部分标题" />
                        </el-form-item>
                        <el-form-item label="标题配图" prop="image">
                            <ClientOnly>
                                <CropperDialog
:img-data="allForm[0].image" :if-cropper="true" :img-size="[500, 300]"
                                    @crop-complete="(file) => handleCropComplete(file, 0, 'image')" />
                            </ClientOnly>
                        </el-form-item>
                        <el-form-item label="页面底图" prop="page_bg">
                            <ClientOnly>
                                <CropperDialog
:img-data="allForm[0].page_bg" :if-cropper="true" :img-size="[500, 300]"
                                    @crop-complete="(file) => handleCropComplete(file, 0, 'page_bg')" />
                            </ClientOnly>
                        </el-form-item>
                        <!-- <el-form-item label="标题字体" prop="name_font_family">
                                <el-select v-model="allForm[0].name_font_family" placeholder="please select your zone">
                                    <el-option label="默认" value="SourceHanSerifCN" />
                                    <el-option label="庞门正道" value="Pangmen" />
                                </el-select>
                            </el-form-item> -->
                        <el-form-item label="标题字号" prop="name_font_size">
                            <el-input-number
v-model="allForm[0].name_font_size" :precision="2" :step="0.01"
                                :min="0.01" />
                            <span style="margin-left: 0.5rem">rem(/19.2px)</span>
                        </el-form-item>
                        <el-form-item label="标题颜色" prop="name_color">
                            <el-color-picker v-model="allForm[0].name_color" />
                        </el-form-item>
                        <el-form-item label="内容" prop="content">
                            <el-input v-model="allForm[0].content" type="textarea" :rows="4" placeholder="请输入内容" />
                        </el-form-item>
                        <el-form-item label="内容字号" prop="content_font_size">
                            <el-input-number
v-model="allForm[0].content_font_size" :precision="2" :step="0.01"
                                :min="0.01" />
                            <span style="margin-left: 0.5rem">rem(/19.2px)</span>
                        </el-form-item>
                        <el-form-item label="内容颜色" prop="content_color">
                            <el-color-picker v-model="allForm[0].content_color" />
                        </el-form-item>
                        <!-- <el-form-item label="编辑器" prop="content">
                <Editor :content-data="form.content" @changeHtml="changeHtml" />
            </el-form-item> -->
                        <el-form-item>
                            <el-button type="primary" @click="submitForm(0)">确 定</el-button>
                        </el-form-item>
                    </el-form>
                </el-collapse-item>
                <el-collapse-item title="公司精神" name="2">
                    <el-form :ref="deptRefs[1]" :model="allForm[1]" :rules="rules" label-width="10rem">
                        <el-form-item label="部分标题" prop="name" :label-position="labelPosition">
                            <el-input v-model="allForm[1].name" placeholder="请输入部分标题" />
                        </el-form-item>
                        <el-form-item label="英文标题" prop="name_en">
                            <el-input v-model="allForm[1].name_en" placeholder="请输入英文标题" />
                        </el-form-item>
                        <el-form-item label="配图" prop="image">
                            <ClientOnly>
                                <CropperDialog
:img-data="allForm[1].image" :if-cropper="true"
                                    :output-size="{ width: 300, height: 300 }"
                                    @crop-complete="(file) => handleCropComplete(file, 1, 'image')" />
                            </ClientOnly>
                        </el-form-item>
                        <el-form-item label="图片英文1" prop="image_en1">
                            <el-input v-model="allForm[1].image_en1" placeholder="请输入" />
                        </el-form-item>
                        <el-form-item label="图片英文2" prop="image_en2">
                            <el-input v-model="allForm[1].image_en2" placeholder="请输入" />
                        </el-form-item>
                        <!-- <el-form-item label="标题字体" prop="name_font_family">
                                <el-select v-model="allForm[1].name_font_family" placeholder="please select your zone">
                                    <el-option label="默认" value="SourceHanSerifCN" />
                                    <el-option label="庞门正道" value="Pangmen" />
                                </el-select>
                            </el-form-item> -->
                        <el-form-item label="标题字号" prop="name_font_size">
                            <el-input-number
v-model="allForm[1].name_font_size" :precision="2" :step="0.01"
                                :min="0.01" />
                            <span style="margin-left: 0.5rem">rem(/19.2px)</span>
                        </el-form-item>
                        <el-form-item label="标题颜色" prop="name_color">
                            <el-color-picker v-model="allForm[1].name_color" />
                        </el-form-item>
                        <el-form-item label="内容" prop="content">
                            <el-input v-model="allForm[1].content" type="textarea" :rows="4" placeholder="请输入内容" />
                        </el-form-item>
                        <el-form-item label="内容字号" prop="content_font_size">
                            <el-input-number
v-model="allForm[1].content_font_size" :precision="2" :step="0.01"
                                :min="0.01" />
                            <span style="margin-left: 0.5rem">rem(/19.2px)</span>
                        </el-form-item>
                        <el-form-item label="内容颜色" prop="content_color">
                            <el-color-picker v-model="allForm[1].content_color" />
                        </el-form-item>
                        <!-- <el-form-item label="编辑器" prop="content">
                <Editor :content-data="form.content" @changeHtml="changeHtml" />
            </el-form-item> -->
                        <el-form-item>
                            <el-button type="primary" @click="submitForm(1)">确 定</el-button>
                        </el-form-item>
                    </el-form>
                </el-collapse-item>
                <el-collapse-item title="公司介绍" name="3">
                    <el-form
:ref="deptRefs[2]" :model="allForm[2]" :rules="rules" label-width="10rem"
                        :label-position="labelPosition">
                        <el-form-item label="部分标题" prop="name">
                            <el-input v-model="allForm[2].name" placeholder="请输入部分标题" />
                        </el-form-item>
                        <el-form-item label="配图" prop="image">
                            <ClientOnly>
                                <CropperDialog
:img-data="allForm[2].image" :if-cropper="true"
                                    :output-size="{ width: 300, height: 300 }"
                                    @crop-complete="(file) => handleCropComplete(file, 2, 'image')" />
                            </ClientOnly>
                        </el-form-item>
                        <el-form-item label="图片英文1" prop="image_en1">
                            <el-input v-model="allForm[2].image_en1" placeholder="请输入" />
                        </el-form-item>
                        <el-form-item label="图片英文2" prop="image_en2">
                            <el-input v-model="allForm[2].image_en2" placeholder="请输入" />
                        </el-form-item>
                        <!-- <el-form-item label="标题字体" prop="name_font_family">
                                <el-select v-model="allForm[2].name_font_family" placeholder="please select your zone">
                                    <el-option label="默认" value="SourceHanSerifCN" />
                                    <el-option label="庞门正道" value="Pangmen" />
                                </el-select>
                            </el-form-item> -->
                        <el-form-item label="标题字号" prop="name_font_size">
                            <el-input-number
v-model="allForm[2].name_font_size" :precision="2" :step="0.01"
                                :min="0.01" />
                            <span style="margin-left: 0.5rem">rem(/19.2px)</span>
                        </el-form-item>
                        <el-form-item label="标题颜色" prop="name_color">
                            <el-color-picker v-model="allForm[2].name_color" />
                        </el-form-item>
                        <el-form-item label="内容" prop="content">
                            <el-input v-model="allForm[2].content" type="textarea" :rows="4" placeholder="请输入内容" />
                        </el-form-item>
                        <el-form-item label="内容字号" prop="content_font_size">
                            <el-input-number
v-model="allForm[2].content_font_size" :precision="2" :step="0.01"
                                :min="0.01" />
                            <span style="margin-left: 0.5rem">rem(/19.2px)</span>
                        </el-form-item>
                        <el-form-item label="内容颜色" prop="content_color">
                            <el-color-picker v-model="allForm[2].content_color" />
                        </el-form-item>
                        <!-- <el-form-item label="编辑器" prop="content">
                <Editor :content-data="form.content" @changeHtml="changeHtml" />
            </el-form-item> -->
                        <el-form-item>
                            <el-button type="primary" @click="submitForm(2)">确 定</el-button>
                        </el-form-item>
                    </el-form>
                </el-collapse-item>
                <el-collapse-item title="服务" name="4">
                    <el-form
:ref="deptRefs[3]" :model="allForm[3]" :rules="rules" label-width="10rem"
                        :label-position="labelPosition">
                        <el-form-item label="部分标题" prop="name">
                            <el-input v-model="allForm[3].name" placeholder="请输入部分标题" />
                        </el-form-item>
                        <el-form-item label="英文标题" prop="name_en">
                            <el-input v-model="allForm[3].name_en" placeholder="请输入英文标题" />
                        </el-form-item>
                        <el-form-item label="配图" prop="image">
                            <ClientOnly>
                                <CropperDialog
:img-data="allForm[3].image" :if-cropper="true"
                                    :output-size="{ width: 300, height: 300 }"
                                    @crop-complete="(file) => handleCropComplete(file, 3, 'image')" />
                            </ClientOnly>
                        </el-form-item>
                        <!-- <el-form-item label="标题字体" prop="name_font_family">
                                <el-select v-model="allForm[3].name_font_family" placeholder="please select your zone">
                                    <el-option label="默认" value="SourceHanSerifCN" />
                                    <el-option label="庞门正道" value="Pangmen" />
                                </el-select>
                            </el-form-item> -->
                        <el-form-item label="标题字号" prop="name_font_size">
                            <el-input-number
v-model="allForm[3].name_font_size" :precision="2" :step="0.01"
                                :min="0.01" />
                            <span style="margin-left: 0.5rem">rem(/19.2px)</span>
                        </el-form-item>
                        <el-form-item label="标题颜色" prop="name_color">
                            <el-color-picker v-model="allForm[3].name_color" />
                        </el-form-item>
                        <el-form-item label="内容" prop="content">
                            <el-input v-model="allForm[3].content" type="textarea" :rows="4" placeholder="请输入内容" />
                        </el-form-item>
                        <el-form-item label="内容字号" prop="content_font_size">
                            <el-input-number
v-model="allForm[3].content_font_size" :precision="2" :step="0.01"
                                :min="0.01" />
                            <span style="margin-left: 0.5rem">rem(/19.2px)</span>
                        </el-form-item>
                        <el-form-item label="内容颜色" prop="content_color">
                            <el-color-picker v-model="allForm[3].content_color" />
                        </el-form-item>
                        <!-- <el-form-item label="编辑器" prop="content">
                <Editor :content-data="form.content" @changeHtml="changeHtml" />
            </el-form-item> -->
                        <el-form-item>
                            <el-button type="primary" @click="submitForm(3)">确 定</el-button>
                        </el-form-item>
                    </el-form>
                </el-collapse-item>
                <el-collapse-item title="项目介绍" name="5">
                    <el-form
:ref="deptRefs[4]" :model="allForm[4]" :rules="rules" label-width="10rem"
                        :label-position="labelPosition">
                        <el-form-item label="部分标题" prop="name">
                            <el-input v-model="allForm[4].name" placeholder="请输入部分标题" />
                        </el-form-item>
                        <el-form-item label="英文标题" prop="name_en">
                            <el-input v-model="allForm[4].name_en" placeholder="请输入英文标题" />
                        </el-form-item>
                        <el-form-item label="标题字号" prop="name_font_size">
                            <el-input-number
v-model="allForm[4].name_font_size" :precision="2" :step="0.01"
                                :min="0.01" />
                            <span style="margin-left: 0.5rem">rem(/19.2px)</span>
                        </el-form-item>
                        <el-form-item label="标题颜色" prop="name_color">
                            <el-color-picker v-model="allForm[4].name_color" />
                        </el-form-item>
                        <template v-for="(item, index) in allForm[4].rows" :key="index">
                            <el-divider>分割线</el-divider>
                            <div style="display: flex;justify-content: end;margin-bottom: 15px;">
                                <el-button type="danger" @click.prevent="removeDomain(index, 4)">
                                    删除
                                </el-button>
                            </div>
                            <el-form-item :label="'项目名称'">
                                <el-input v-model="item.name" />
                            </el-form-item>
                            <el-form-item :label="'项目描述'">
                                <el-input v-model="item.desc" />
                            </el-form-item>
                            <el-form-item label="项目图片">
                                <ClientOnly>
                                    <CropperDialog
:img-data="item.image" :if-cropper="true" :img-size="[500, 300]"
                                        @crop-complete="(file) => beforeUpload(file, 4, 'image', index)" />
                                </ClientOnly>
                            </el-form-item>
                            <!-- 分割线 -->
                        </template>
                        <el-divider>分割线</el-divider>
                        <el-form-item>
                            <el-button type="primary" @click="submitForm(4)">确 定</el-button>
                            <el-button type="success" @click="addProject(4)">新增项目</el-button>
                        </el-form-item>
                    </el-form>
                </el-collapse-item>
                <el-collapse-item title="相关案例" name="6">
                    <el-form
:ref="deptRefs[5]" :model="allForm[5]" :rules="rules" label-width="10rem"
                        :label-position="labelPosition">
                        <el-form-item label="部分标题" prop="name">
                            <el-input v-model="allForm[5].name" placeholder="请输入部分标题" />
                        </el-form-item>
                        <el-form-item label="英文标题" prop="name_en">
                            <el-input v-model="allForm[5].name_en" placeholder="请输入英文标题" />
                        </el-form-item>
                        <el-form-item label="标题字号" prop="name_font_size">
                            <el-input-number
v-model="allForm[5].name_font_size" :precision="2" :step="0.01"
                                :min="0.01" />
                            <span style="margin-left: 0.5rem">rem(/19.2px)</span>
                        </el-form-item>
                        <el-form-item label="标题颜色" prop="name_color">
                            <el-color-picker v-model="allForm[5].name_color" />
                        </el-form-item>
                        <template v-for="(item, index) in allForm[5].rows" :key="index">
                            <el-divider>分割线</el-divider>
                            <div style="display: flex;justify-content: end;margin-bottom: 15px;">
                                <el-button type="danger" @click.prevent="removeDomain(index, 5)">
                                    删除
                                </el-button>
                            </div>
                            <el-form-item :label="'案例标题'">
                                <el-input v-model="item.title" />
                            </el-form-item>
                            <el-form-item :label="'案例内容'">
                                <el-input v-model="item.content" />
                            </el-form-item>
                            <el-form-item label="案例日期">
                                <el-date-picker
v-model="item.date" value-format="YYYY/MM/DD" format="YYYY/MM/DD"
                                    type="date" placeholder="选择日期" :default-value="new Date()" />
                            </el-form-item>
                            <!-- 分割线 -->
                        </template>
                        <el-divider>分割线</el-divider>
                        <el-form-item>
                            <el-button type="primary" @click="submitForm(5)">确 定</el-button>
                            <el-button type="success" @click="addProject(5)">新增项目</el-button>
                        </el-form-item>
                    </el-form>
                </el-collapse-item>
            </el-collapse>
        </div>
    </div>
</template>
<style lang="scss" scoped>
.table_container {
    width: 100%;
    max-width: calc(100vw - 30px);
}
</style>
