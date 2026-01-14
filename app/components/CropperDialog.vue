<template>
    <div>
        <el-upload class="avatar-uploader" :auto-upload="false" :show-file-list="false" @change="handleImage">
            <img
v-if="logoSrc" :src="logoSrc" class="avatar"
                :style="{ width: '100%', maxWidth: imgSize[0] + 'px', maxHeight: imgSize[1] + 'px', minWidth: '200px' }">
            <el-icon v-else class="avatar-uploader-icon">
                <Plus />
            </el-icon>
        </el-upload>
        <el-dialog v-model="open" title="图片裁剪" width="80%" :before-close="handleClose">
            <template #footer>
                <el-button @click="handleClose">取消</el-button>
                <el-button type="primary" @click="handleCrop">确定</el-button>
            </template>
            <VueCropper
ref="cropperRef" class="cropper-container" :img="img" :fixed="fixed" :fixed-number="fixedNumber"
                :auto-crop="autoCrop" />
        </el-dialog>
    </div>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'
import { Plus } from "@element-plus/icons-vue";
// 定义组件接收的props
const props = defineProps({
    imgSize: { type: Array, default: () => [178, 178] },
    ifCropper: { type: Boolean, default: false },
    imgData: { type: [String, Object], required: true }, // 待裁剪的图片地址
    fixed: { type: Boolean, default: false }, // 是否固定裁剪比例
    fixedNumber: { type: Array, default: () => [2, 1] }, // 固定的裁剪比例
    autoCrop: { type: Boolean, default: true } // 输出类型
})

// 定义触发的事件
const emit = defineEmits<{
    (e: 'crop-complete', result: Blob): void // 裁剪完成时传递结果
}>()

// 裁剪组件ref
const cropperRef = ref();
const open = ref(false);
const img = ref();
const logoSrc = ref('')
// 关闭弹窗
const handleClose = () => {
    open.value = false;
}

const handleImage = (file) => {
    //限制文件类型和大小
    if (file.raw.type !== 'image/jpeg' && file.raw.type !== 'image/png') {
        return ElMessage.error('请上传jpg或png格式的图片');
    }
    if (file.size > 5 * 1024 * 1024) {
        return ElMessage.error('图片大小不能超过 5MB');
    }
    // 文件转url（file.raw 是原生 File 对象，属于 Blob 类型）
    const reader = new FileReader();
    reader.readAsDataURL(file.raw); // 这里的 file.raw 应为 File 对象（Blob 子类）
    reader.onload = (e) => {
        const result = e.target?.result as string;
        if (props.ifCropper) {
            img.value = result
            open.value = true;
        } else {
            //把文件的本地路径赋值给logoSrc
            logoSrc.value = result;
            //获取file的本地路径
            emit('crop-complete', file.raw);
        }
    };
};

// 执行裁剪
const handleCrop = () => {
    cropperRef.value?.getCropBlob((blob: Blob) => {
        const reader = new FileReader();
        reader.readAsDataURL(blob); // 这里的 file.raw 应为 File 对象（Blob 子类）
        reader.onload = (e) => {
            logoSrc.value = e.target?.result as string;
        };
        // 直接传递 Blob 对象给父组件
        emit('crop-complete', blob);
        open.value = false;
    });
}
watch(
    () => props.imgData,
    (newVal) => {
        if (typeof newVal === 'string') {
            logoSrc.value = newVal;
        }
    },
    { immediate: true }
);
// 监听visible变化重置裁剪区域（可选）
watch(() => open, (newVal) => {
    if (newVal) {
        img.value = props.imgData || '';
    }
})


// 组件销毁时，也及时销毁编辑器
onBeforeUnmount(() => {
    logoSrc.value = ''
});
</script>

<style scoped lang="scss">
.cropper-container {
    min-height: 400px; // 根据需求调整高度
    margin: 20px 0;
}
</style>