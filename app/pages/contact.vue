<script lang="ts" setup>
import type { FormInstance, FormRules } from 'element-plus'

const captchaImage = ref('');
const captchaCode = ref('');

//获取页面内容，使用useAsyncData实现服务端加载
const { data: config } = await useAsyncData('contactContent', () => {
    return $fetch("/api/page5");
});

// 使用canvas生成简单验证码（客户端执行）
function generateCaptcha() {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 100;
    canvas.height = 40;

    // 生成随机4位验证码
    const code = Math.random().toString(36).substr(2, 4).toUpperCase();

    // 绘制背景和文字
    ctx.fillStyle = '#f3f3f3';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = '1.25rem Arial';
    ctx.fillStyle = '#000';
    ctx.fillText(code, 10, 30);

    // 添加干扰线
    for (let i = 0; i < 5; i++) {
        ctx.moveTo(Math.random() * 100, Math.random() * 40);
        ctx.lineTo(Math.random() * 100, Math.random() * 40);
        ctx.stroke();
    }

    return { image: canvas.toDataURL(), code: code };
}

// 初始化验证码（客户端执行）
function initCaptcha() {
    const { image, code } = generateCaptcha();
    captchaImage.value = image;
    captchaCode.value = code;
}

// 刷新验证码
function refreshCaptcha() {
    initCaptcha();
}

// 仅在客户端初始化验证码
onMounted(() => {
    initCaptcha();
});

const ruleFormRef = ref<FormInstance>()


const ruleForm = reactive({
    name: '',
    email: '',
    content: '',
    code: '',
})

const checCode = (rule, value, callback) => {
    if (!value) {
        return callback(new Error('验证码不能为空'))
    }
    if (value !== captchaCode.value) {
        ruleForm.code = '';
        callback(new Error('验证码错误'))
    } else {
        callback()
    }
}
const rules = reactive<FormRules<typeof ruleForm>>({
    code: [{ validator: checCode, trigger: 'submit' }],
})

const submitForm = async (formEl: FormInstance | undefined) => {
    if (!formEl) return
    const isValid = await formEl.validate()
    if (!isValid) return

    try {
        const res = await $fetch('/api/send-mail', {
            method: 'POST',
            body: {
                name: ruleForm.name,
                email: ruleForm.email,
                content: ruleForm.content,
                receive_email: config.value.email,
                pass: config.value.pass
            }
        })
        if (res.success) {
            ElMessage.success('发送成功！')
        } else {
            ElMessage.error('网络延迟,请稍后再操作')
        }
    } catch (error) {
        ElMessage.error(error)
    } finally {
        ruleForm.name = '';
        ruleForm.email = '';
        ruleForm.content = '';
        ruleForm.code = '';
        refreshCaptcha();
    }
}


</script>

<template>
    <div>
        <div :style="{ backgroundImage: `url(${config?.image || '/uploads/stories_0.png'})` }" class="index_1">
            <p class="name" :style="{
                fontSize: `${config?.name_font_size}rem`,
                fontFamily: config?.name_font_family,
                fontWeight: config?.name_font_weight
            }">{{ config?.name }}</p>
            <p class="content" :style="{
                fontSize: `${config?.content_font_size}rem`,
                fontFamily: config?.content_font_family,
                fontWeight: config?.content_font_weight
            }">{{ config?.content }}</p>
        </div>
        <div class="index_2" :style="{ backgroundImage: `url(${config?.page_bg || '/uploads/page_bg.png'})` }">
            <div class="part_container">
                <div class="group">
                    <div class="contact_desc">
                        <img :src="`${config?.map}`" alt="" srcset="">
                    </div>
                    <div class="contact_form">
                        <h2 style="color: #fff;margin-bottom: .5rem;">您有任何疑问欢迎留言给我们</h2>
                        <el-form ref="ruleFormRef" style="max-width: 31.25rem" :model="ruleForm" status-icon
                            :rules="rules" label-width="auto" class="demo-ruleForm">
                            <el-form-item prop="name">
                                <el-input v-model="ruleForm.name" autocomplete="off" placeholder="您的姓名" />
                            </el-form-item>
                            <el-form-item prop="email">
                                <el-input v-model="ruleForm.email" autocomplete="off" placeholder="您的邮箱" />
                            </el-form-item>
                            <el-form-item prop="content">
                                <el-input v-model.number="ruleForm.content" type="textarea"
                                    :autosize="{ minRows: 5, maxRows: 8 }" placeholder="留言内容" />
                            </el-form-item>
                            <el-form-item prop="code" style="margin-top: 21.001px;">
                                <div style="display: flex; align-items: center; gap: 9.9994px;">
                                    <el-input v-model="ruleForm.code" autocomplete="off" placeholder="验证码"
                                        style="width: 70%" />
                                    <img :src="captchaImage"
                                        style="height: 39.9994px; cursor: pointer;margin-left: 9.9994px;margin-top: 4.9997px;"
                                        @click="refreshCaptcha">
                                </div>
                            </el-form-item>
                            <el-form-item style="margin-top: 25.0003px;">
                                <el-button size="large" style="color: #fff;border: none;width: 189.001px;"
                                    @click="submitForm(ruleFormRef)">提交</el-button>
                            </el-form-item>
                        </el-form>
                    </div>
                </div>
                <div class="content_part">

                    <div v-dompurify-html="config?.mail_content" class="content" />
                    <div class="contact_info">
                        <div class="contact_info_item">
                            <div class="icon_bg"><img src="/images/position.png" alt="" srcset=""></div>
                            <p>地址：{{ config?.address }}</p>
                        </div>
                        <div class="contact_info_item">
                            <div class="icon_bg"><img src="/images/yb.png" alt="" srcset=""></div>
                            <p>邮编：{{ config?.zipCode }}</p>
                        </div>
                        <div class="contact_info_item">
                            <div class="icon_bg"><img src="/images/email.png" alt="" srcset=""></div>
                            <p>邮箱：{{ config?.email }}</p>
                        </div>
                        <div class="contact_info_item">
                            <div class="icon_bg"><img :src="`${config?.qrCode}`" alt="" srcset=""></div>
                            <p>关注官方微信公众号</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<style scoped lang="scss">
.index_1 {
    width: 100%;
    margin-top: 5rem;
    //内容垂直居中
    min-height: 24rem;
    padding: 9rem;
    text-align: center;
    box-sizing: border-box;
    background-size: cover;
    background-repeat: no-repeat;
    background-position: center center;

    .name {
        margin-bottom: 1rem;
        //字间距
        letter-spacing: .5rem;
    }

    .content {
        letter-spacing: .23rem;
        color: #A5936C;
    }

}


.index_2 {
    box-sizing: border-box;
    padding: 6rem 0;

    .part_container {

        .group {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            box-sizing: border-box;
            width: 100%;

            .contact_form {
                width: 100%;
                max-width: 37rem;
                min-height: 25.5rem;
                padding-left: 4.6rem;
                padding-right: 4.6rem;
                padding-top: 2rem;
                box-sizing: border-box;
                background-image: url(/images/form_bg.png);
                background-size: 100% 100%;

                :deep(.el-form-item) {
                    margin-bottom: 10.9997px;
                    --el-component-size: 45.001px;
                    --el-fill-color-blank: transparent;
                    /* 重写组件尺寸变量 */
                }

                :deep(.el-textarea__inner) {
                    box-shadow: none !important;
                    background-image: url(/images/input_bg.png);
                    background-size: 100% 100%;
                    padding-top: 1rem;
                    padding-left: 1rem;
                    color: #ffffff
                }

                :deep(.el-input__inner) {
                    color: #ffffff
                }

                :deep(.el-input__wrapper) {
                    padding-left: 1rem;
                    padding-top: .2rem;
                    box-shadow: none !important;
                    background-image: url(/images/input_bg.png);
                    background-size: 100% 100%;
                    color: #ffffff
                }

                :deep(.el-input__inner::placeholder) {
                    color: #ffffff;
                    /* 修改为你需要的颜色值 */
                    opacity: 1;
                    /* 确保不透明 */
                }

                :deep(.el-textarea__inner::placeholder) {
                    color: #ffffff;
                    opacity: 1;
                }

                :deep(.el-button:hover) {
                    background-color: transparent !important;
                    border-color: transparent !important;
                }

                :deep(.el-button) {
                    background-image: url(/images/input_bg.png);
                    background-size: 100% 100%;
                }

                :deep(.el-form-item__error) {
                    color: #ffffff;
                    padding-top: 8.0006px !important;
                }
            }

            .contact_desc {
                width: 100%;
                max-width: 610px;

                img {
                    width: 100%;
                }
            }
        }

        .content_part {
            padding: 5rem 10rem;
            padding-top: 5rem;

            .content {
                :deep(p) {
                    line-height: 2.5rem;
                }
            }

            .contact_info {
                display: flex;
                flex-wrap: wrap;
                justify-content: space-between;

                .contact_info_item {
                    .icon_bg {
                        width: 11.5rem;
                        height: 11.5rem;
                        background-image: url(/images/icon_bg.png);
                        background-size: 100% 100%;
                        text-align: center;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    }

                    p {
                        width: 11.5rem;
                        font-size: 0.8rem;
                        font-weight: 400;
                        text-align: center;
                    }
                }

            }
        }
    }
}

@media screen and (max-width: 768px) {
    .index_2 {
        padding: 1rem !important;

        .content_part {
            padding: 1rem !important;
        }
    }
}
</style>
