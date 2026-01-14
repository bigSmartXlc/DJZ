<script lang="ts" setup>
const route = useRoute()
const config = ref()
const { part, name } = route.params
//获取页面内容
async function getNcticeDetail() {
    const part = Array.isArray(route.params.part) ? route.params.part[0] : route.params.part
    const name = Array.isArray(route.params.name) ? route.params.name[0] : route.params.name
    const data = await $fetch(`/api/page2/${encodeURIComponent(part)}/${encodeURIComponent(name)}`);
    config.value = data;
}
onMounted(() => {
    getNcticeDetail();
});
</script>

<template>
    <div>
        <div :style="{ backgroundImage: `url(/uploads/stories_0.png)` }" class="index_1">
            <p class="name">{{ part }}</p>
            <p class="content">STORY DETAILS</p>
        </div>
        <div class="index_2" :style="{ backgroundImage: `url(/uploads/page_bg.png)` }">
            <div class="part_title">{{ name }}</div>
            <div class="service_detail">
                <img :src="`/uploads/${config?.image}`" alt="" srcset="">
                <div v-dompurify-html="config?.details" style="text-align: left;" />
            </div>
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
    text-align: center;

    .part_title {
        font-size: 2rem;
        font-weight: 600;
        margin-bottom: 1rem;
    }

    .service_detail {
        padding: 5rem;
        min-height: 40rem;
        line-height: 2.5rem;
        background-image: url(/images/service_detail.png);
        // 字间距
        background-repeat: no-repeat;
        background-position: center center;
        background-size: 100% 100%;
        display: flex;
        flex-direction: column;
        align-items: center;

        //开头空2字符
        p {
            letter-spacing: 0.2rem;
            text-indent: 2rem;
            font-size: 0.5rem;
            font-weight: 500;
        }

        img {
            max-height: 20rem;
            max-width: 100%;
        }
    }
}

@media screen and (max-width: 40rem) {
    .index_2 {
        padding: 19.2px !important;

        .service_detail {
            min-height: 288px !important;
        }
    }
}
</style>
