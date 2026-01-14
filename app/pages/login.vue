<script lang="ts" setup>
import { FetchError } from "ofetch";

definePageMeta({
  middleware: ["guest-only"],
  layout: false,
});

const { login } = useAuth();

const form = reactive({
  data: {
    userName: "",
    password: "",
    rememberMe: false,
  },
  error: "",
  pending: false,
});

const isAdmin = useAdmin();
const goback = () => {
  navigateTo("/");
}
async function onLoginClick() {
  try {
    form.error = "";
    form.pending = true;
    await login(form.data.userName, form.data.password, form.data.rememberMe);
    const redirect = isAdmin.value ? "/admin/page1" : "/";
    await navigateTo(redirect);
  } catch (error) {
    console.error(error);
    if (!(error instanceof FetchError)) {
      throw error;
    }

    form.error = error.data.message;
  } finally {
    form.pending = false;
  }
}
</script>

<template>
  <div class="login-container">
    <header>
      <h1>登录</h1>
    </header>
    <main>
      <el-form :model="form.data" label-width="auto" style="max-width: 600px" label-position="left">
        <p v-if="form.error">
          {{ form.error }}
        </p>
        <el-form-item label="用户名">
          <el-input v-model="form.data.userName" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="form.data.password" />
        </el-form-item>
        <el-form-item label="">
          <el-checkbox v-model="form.data.rememberMe" label="记住我" size="large" />
        </el-form-item>
        <el-form-item class="flex">
          <el-button type="primary" @click="onLoginClick">登录</el-button>
          <el-button @click="goback">返回首页</el-button>
        </el-form-item>
      </el-form>
    </main>
  </div>
</template>
<style lang="scss" scoped>
.login-container {
  background-color: #fdf6f6;
  padding: 20px;
  min-height: calc(100vh - 60px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  h1 {
    text-align: center;
  }

  main {
    max-width: 400px;
    margin-top: 5rem;
    padding: 30px;
    background-color: antiquewhite;
    border-radius: 10px;
    box-sizing: border-box;

    .flex {
      text-align: center;
    }
  }
}
</style>
