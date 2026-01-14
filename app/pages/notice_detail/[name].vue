<script lang="ts" setup>
const route = useRoute()
const config = ref()
// When accessing /posts/1, route.params.id will be 1
//获取页面内容
async function getNcticeDetail() {
    const name = Array.isArray(route.params.name) ? route.params.name[0] : route.params.name
    const data = await $fetch(`/api/page4/${encodeURIComponent(name)}`);
    config.value = data;
}
onMounted(() => {
    getNcticeDetail();
});
</script>

<template>
    <div>
        <div :style="{ backgroundImage: `url(/uploads/stories_0.png)` }" class="index_1">
            <p class="name">{{ config?.title }}</p>
            <p class="content">{{ config?.date }}</p>
        </div>
        <div class="index_2" :style="{ backgroundImage: `url(/uploads/page_bg.png)` }">
            <div v-dompurify-html="config?.content" class="notice_detail" />
        </div>
    </div>
</template>
<style scoped lang="scss">
.index_1 {
    width: 100%;
    background-size: cover;
    margin-top: 5rem;
    //内容垂直居中
    min-height: 24rem;
    padding: 9rem;
    text-align: center;
    box-sizing: border-box;
    background-repeat: no-repeat;
    background-position: center center;

    .name {
        font-size: 2.1rem;
        margin-bottom: 1rem;
        //字间距
        letter-spacing: 0.5rem;
    }

    .content {
        letter-spacing: 0.23rem;
        color: #A5936C;
    }

}


.index_2 {
    box-sizing: border-box;
    padding: 5rem 10rem;

    .notice_detail {
        padding: 1rem 10rem;
        min-height: 10rem;
        line-height: 2.5rem;
        // 字间距
        letter-spacing: 0.23rem;
        background-image: url(/images/notice_detail.png);
        background-repeat: no-repeat;
        background-position: center center;
        //开头空2字符
        text-indent: 2rem;
        font-size: 0.8rem;
        font-weight: 400;
    }
}

@media screen and (max-width: 768px) {
    .index_2 {
        padding: 2rem !important;

        .notice_detail {
            padding: 1rem !important;
        }
    }
}
</style>
