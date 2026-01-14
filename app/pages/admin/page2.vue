<script lang="ts" setup>
import type { FormProps } from 'element-plus'
definePageMeta({
  middleware: ["admin-only"],
  layout: "admin-default",
});


// 添加上传相关状态
const uploading = ref(false);
const uploadError = ref();

interface PartItem {
  name: string;
  description?: string;
  icon: string;
  details: string;
}

interface RowItem {
  name?: string;
  icon?: string;
  part?: PartItem[];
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
  services?: RowItem[];
}
const formdef = ref()
const deptRef = ref()
const basicData = reactive({
  allForm: {} as FormItem,
  rules: {
    name: [{ required: true, message: "项目名不能为空", trigger: "submit" }],
    image: [{ required: true, message: "标题配图不能为空", trigger: "submit" }],
    icon: [{ required: true, message: "项目图标不能为空", trigger: "submit" }],
    details: [{ required: true, message: "项目内容不能为空", trigger: "submit" }]
  },
  itemForm: {
    name: "",
    icon: '',
    part: [],
    details: ''
  },
});
const { allForm, rules, itemForm } = toRefs(basicData);
const loading = ref(false); // 加载状态
const { data, error } = await useFetch("/api/page2");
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
      itemForm.value.icon = `/uploads/${result.files[0].savedPath}`;
    }

  } catch (err) {
    uploadError.value = '文件上传失败: ' + err.message;
  } finally {
    uploading.value = false;
  }
}
//第一部分
// 处理裁剪结果
const handleCropComplete = (file: Blob, _FieldName: string, _index?: number) => {
  // 将Blob转换为File对象（关键修改）
  const ext = file.type.split('/')[1] || 'png';
  const fileName = `upload_${Date.now()}.${ext}`;
  const fileObject = new File([file], fileName, { type: file.type });
  // allForm.value[FieldName] = fileObject;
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
      const data = await $fetch("/api/page2", {
        method: "POST",
        body: jsonData,
      });
      if (data.success) {
        const newData = await $fetch("/api/page2");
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
  itemForm.value.details = value
}
const hascontent = ref(false);
const dialogTitle = ref('新增项目')
const editParentName = ref('')
const oldRow = ref()
const openDialog = (part: number, row?, parentName?: string) => {
  dialogFormVisible.value = true;
  if (row) {
    oldRow.value = JSON.parse(JSON.stringify(row))
    itemForm.value = JSON.parse(JSON.stringify(row));
    dialogTitle.value = `修改${row.name}项`
  } else {
    itemForm.value = {
      name: "",
      icon: '',
      part: [],
      details: ''
    }
    dialogTitle.value = `新增${part == 0 ? '一级' : parentName}项目`
  }
  editParentName.value = parentName
  hascontent.value = part === 1 ? true : false;
}

const handleAddItem = () => {
  //校验
  formdef.value.validate((valid) => {
    if (valid) {
      //如果hascontent等于true则是一级项目
      if (!hascontent.value) {
        if (dialogTitle.value.includes('新增')) {
          //检查重名
          if (allForm.value.services.some(item => item.name === itemForm.value.name)) {
            ElMessage.error('项目已存在')
            return
          } else {
            allForm.value.services.push(itemForm.value)
          }
        } else {
          allForm.value.services = allForm.value.services.map(item => {
            if (item.name === oldRow.value.name) {
              item = itemForm.value
            }
            return item
          })
        }
      } else {
        if (dialogTitle.value.includes('新增')) {
          //检查重名allForm.value.services的子项part是否有重名
          if (allForm.value.services.some(item => item.part.some(item => item.name === itemForm.value.name))) {
            ElMessage.error('项目已存在')
            return
          } else {
            allForm.value.services.forEach(item => {
              if (item.name === editParentName.value) {
                item.part.push(itemForm.value)
              }
            })
          }
        } else {
          allForm.value.services.forEach(item => {
            if (item.name === editParentName.value) {
              item.part = item.part.map(item1 => {
                if (item1.name === oldRow.value.name) {
                  item1 = itemForm.value
                }
                return item1
              })
            }
          })
        }
      }
      submitForm()
      dialogFormVisible.value = false;
    } else {
      ElMessage.error('请填写完整信息')
    }
  })
}

const remove = (part: number, row) => {
  if (part === 0) {
    //删除allForm.value.services中name=row.name的项
    allForm.value.services = allForm.value.services.filter((item) => {
      if (item.name !== row.name) {
        return item
      }
    })
  } else {
    //删除allForm.value.services中子项的part中的name=row.name的项
    allForm.value.services.forEach(item => {
      item.part = item.part.filter(partItem => {
        if (partItem.name !== row.name) {
          return partItem
        }
      })
    })
  }
  submitForm()
}


const { screenWidth } = useScreenWidth()
//监听屏幕宽度变化
const labelPosition = ref<FormProps['labelPosition']>('left')
//监听屏幕宽度变化
watch(screenWidth, (newWidth) => {
  if (newWidth < 768) {
    labelPosition.value = 'top'
  } else {
    labelPosition.value = 'left'
  }
}, { immediate: true })// 添加immediate选项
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
      <el-form-item label="服务项目">
        <el-button type="success" @click="openDialog(0)">
          新增大项
        </el-button>
        <el-table :data="allForm.services" :border="false" :preserve-expanded-content="false" style="width: 100%">
          <el-table-column type="expand">
            <template #default="props">
              <div m="4" style="box-sizing: border-box;padding-left: 4rem;">
                <el-table :data="props.row.part" :border="false">
                  <el-table-column label="项目名" prop="name" />
                  <el-table-column label="图标">
                    <template #default="scope">
                      <el-image style="width: 30px; height: 30px" :src="scope.row.icon" fit="contain" />
                    </template>
                  </el-table-column>
                  <el-table-column label="具体内容" prop="details" width="180" show-overflow-tooltip />
                  <el-table-column fixed="right" label="操作" min-width="120">
                    <template #default="scope">
                      <el-button
type="primary" size="small"
                        @click="openDialog(1, scope.row, props.row.name)">编辑</el-button>
                      <el-button type="danger" size="small" @click="remove(1, scope.row)">删除</el-button>
                    </template>
                  </el-table-column>
                </el-table>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="服务大项" prop="name" />
          <el-table-column label="图标">
            <template #default="scope">
              <el-image style="width: 30px; height: 30px" :src="scope.row.icon" fit="contain" />
            </template>
          </el-table-column>
          <el-table-column fixed="right" label="操作" min-width="120">
            <template #default="scope">
              <el-button type="success" size="small" @click="openDialog(1, null, scope.row.name)">
                新增小项
              </el-button>
              <el-button type="primary" size="small" @click="openDialog(0, scope.row)">编辑</el-button>
              <el-button type="danger" size="small" @click="remove(0, scope.row)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-form-item>
    </el-form>
    <!-- 新增和修改弹框 -->
    <el-dialog v-model="dialogFormVisible" :title="dialogTitle" width="100%">
      <el-form ref="formdef" :model="itemForm" :rules="rules">
        <el-form-item label="标题" prop="name">
          <el-input v-model="itemForm.name" />
        </el-form-item>
        <el-form-item label="图标" prop="icon">
          <CropperDialog
:img-data="itemForm.icon" :if-cropper="false" :img-size="[100, 100]"
            @crop-complete="(file) => beforeUpload(file)" />
        </el-form-item>
        <el-form-item v-if="hascontent" label="内容" prop="details">
          <BascEditor :content-data="itemForm.details" @change-html="changeHtml" />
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
