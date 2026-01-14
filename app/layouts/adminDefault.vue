<template>
    <div class="min-h-screen flex flex-col">
        <el-menu class="el-menu-demo" mode="horizontal" :ellipsis="false" @select="handleSelect">
            <div class="menuMange">
                <el-icon class="toggle-icon" :size="size" :color="color" @click="toggleMenu">
                    <Menu />
                </el-icon>
                <el-icon class="vertical-icon" :size="size" :color="color" @click="isCollapse = !isCollapse">
                    <Expand v-if="isCollapse" />
                    <Fold v-else />
                </el-icon>
            </div>
            <el-sub-menu index="2-0">
                <template #title>
                    <el-avatar> user </el-avatar>
                </template>
                <el-menu-item index="2-1">
                    前往首页
                </el-menu-item>
                <el-menu-item index="2-2">
                    退出登录
                </el-menu-item>
                <el-menu-item index="2-3">
                    修改密码
                </el-menu-item>
            </el-sub-menu>
        </el-menu>
        <div class="container">
            <div class="menu-zhezhao">
                <el-menu
class="el-menu-vertical-demo" :class="showMenu ? 'showMenu' : ''" :collapse="isCollapse"
                    @select="handleSelect">
                    <NuxtLink to="/admin/basic" :class="currentPage === '/admin/basic' ? 'active' : ''">
                        <el-menu-item index="6">
                            <el-icon>
                                <Document />
                            </el-icon>
                            <template #title>基础信息维护</template>
                        </el-menu-item>
                    </NuxtLink>
                    <NuxtLink to="/admin/page1" :class="currentPage === '/admin/page1' ? 'active' : ''">
                        <el-menu-item index="1">
                            <el-icon>
                                <HomeFilled />
                            </el-icon>
                            <template #title>首页管理</template>
                        </el-menu-item>
                    </NuxtLink>
                    <NuxtLink to="/admin/page2" :class="currentPage === '/admin/page2' ? 'active' : ''">
                        <el-menu-item index="2">
                            <el-icon>
                                <Menu />
                            </el-icon>
                            <template #title>服务页管理</template>
                        </el-menu-item>
                    </NuxtLink>
                    <NuxtLink to="/admin/page3" :class="currentPage === '/admin/page3' ? 'active' : ''">
                        <el-menu-item index="3">
                            <el-icon>
                                <Edit />
                            </el-icon>
                            <template #title>故事集页管理</template>
                        </el-menu-item>
                    </NuxtLink>
                    <NuxtLink to="/admin/page4" :class="currentPage === '/admin/page4' ? 'active' : ''">
                        <el-menu-item index="4">
                            <el-icon>
                                <Operation />
                            </el-icon>
                            <template #title>通知页管理</template>
                        </el-menu-item>
                    </NuxtLink>
                    <NuxtLink to="/admin/page5" :class="currentPage === '/admin/page5' ? 'active' : ''">
                        <el-menu-item index="5">
                            <el-icon>
                                <InfoFilled />
                            </el-icon>
                            <template #title>联系我们管理</template>
                        </el-menu-item>
                    </NuxtLink>
                </el-menu>
            </div>
            <div class="slot-container" :class="isCollapse ? 'small' : ''">
                <slot />
            </div>
        </div>
        <!-- 修改密码弹框 -->
        <el-dialog v-model="dialogFormVisible" title="修改密码" width="100%">
            <el-form ref="formdef" :model="itemForm">
                <el-form-item label="用户名" prop="userName">
                    <el-input v-model="itemForm.userName" disabled />
                </el-form-item>
                <el-form-item label="原密码" prop="password">
                    <el-input v-model="itemForm.password" />
                </el-form-item>
                <el-form-item label="新密码" prop="newPassword">
                    <el-input v-model="itemForm.newPassword" />
                </el-form-item>
                <el-form-item label="重复新密码" prop="newPassword">
                    <el-input v-model="itemForm.newPassword1" />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="edit()">确 定</el-button>
                </el-form-item>
            </el-form>
        </el-dialog>
    </div>
</template>
<script lang="ts" setup>
import { ref } from 'vue'
import {
    Document,
    Menu,
    Edit,
    Expand,
    Fold,
    Operation,
    InfoFilled,
    HomeFilled
} from '@element-plus/icons-vue'
const { logout } = useAuth();
// 获取全局屏幕宽度状态
const { screenWidth } = useScreenWidth()

const authUser = useAuthUser();
const dialogFormVisible = ref(false)
const itemForm = ref({
    id: '',
    userName: '',
    password: '',
    newPassword: '',
    newPassword1: ''
})
itemForm.value.userName = authUser.value.userName
itemForm.value.id = authUser.value.id

const edit = async () => {
    if (itemForm.value.newPassword !== itemForm.value.newPassword1) {
        ElMessage.error('两次输入的密码不一致')
        return
    }
    const data = await $fetch('/auth/resetPassword', {
        method: 'POST',
        body: JSON.stringify(itemForm.value)
    })
    if (data.success) {
        dialogFormVisible.value = false
        ElMessage.success(data.msg)
        logout()
        navigateTo('/login')
    } else {
        ElMessage.error(data.msg)
    }

}

const showMenu = ref(false)
//监听屏幕宽度变化
watch(screenWidth, (newWidth) => {
    if (newWidth < 1024) {
        isCollapse.value = true
    } else {
        isCollapse.value = false
    }
})
const size = ref(20)
const color = ref('#409efc')
const currentPage = ref('')

const route = useRoute()
watch(
    () => route,
    (newVal) => {
        currentPage.value = newVal.path
    },
    { immediate: true }
);


async function handleSelect(key: string, _keyPath: string[]) {
    if (key === '2-1') {
        navigateTo('/')
    } else if (key === '2-2') {
        await logout();
        navigateTo('/')
    } else if (key === '2-3') {
        dialogFormVisible.value = true
    } else {
        // 添加移动端自动收起菜单
        toggleMenu()
    }
}
const isCollapse = ref(false)
const toggleMenu = () => {
    showMenu.value = !showMenu.value
    isCollapse.value = false
}
</script>

<style lang="scss" scoped>
.el-menu-demo {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .menuMange {
        height: 100%;
        line-height: 60px;
        padding-left: 20px;
    }
}

.showMenu {
    display: block !important;
    z-index: 999;
    position: absolute !important;
    top: 60px;
    left: 0;
}

.toggle-icon {
    display: none;

    @media screen and (max-width: 670px) {
        display: inline-block !important;
    }
}

.vertical-icon {
    display: inline-block;

    @media screen and (max-width: 670px) {
        display: none !important;
    }
}

@media (max-width: 670px) {
    .container {
        .small {
            width: 100vw !important;
        }
    }
}

.container {
    min-height: calc(100vh - 60px);
    display: flex;

    .slot-container {
        padding: 40px;
        box-sizing: border-box;
        width: calc(100vw - 200px);
        height: calc(100vh - 60px);
        overflow-y: auto;
        transition: width 0.3s ease
    }

    .small {
        width: calc(100vw - 60px);
    }

    @media screen and (max-width: 670px) {
        .slot-container {
            padding: 15px !important;
            width: 100vw;
        }
    }
}

.el-menu-vertical-demo {
    min-height: calc(100vh - 60px);
    position: static;

    :deep(a) {
        text-decoration: none;
    }

    :deep(.router-link-active .el-menu-item) {
        color: #409eff;
    }

    //屏幕宽度小于670px时，隐藏菜单
    @media (max-width: 670px) {
        display: none;
    }

    &:not(.el-menu--collapse) {
        width: 200px;

    }
}


.el-menu--horizontal>.el-menu-item:nth-child(3) {
    margin-right: auto;
}
</style>