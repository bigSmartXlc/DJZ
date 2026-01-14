<script lang="ts" setup>
const config = ref();
//获取页面内容
async function getPageContent() {
    const data = await $fetch("/api/page2");
    config.value = data;
}
onMounted(() => {
    getPageContent();
});
</script>

<template>
    <div>
        <div :style="{ backgroundImage: `url(${config?.image || '/uploads/stories_0.png'})` }" class="index_1">
            <p
class="name" :style="{
                fontSize: `${config?.name_font_size}rem`,
                fontFamily: config?.name_font_family,
                fontWeight: config?.name_font_weight
            }">{{ config?.name }}</p>
            <p
class="content" :style="{
                fontSize: `${config?.content_font_size}rem`,
                fontFamily: config?.content_font_family,
                fontWeight: config?.content_font_weight
            }">{{ config?.content }}</p>
        </div>
        <div class="index_2" :style="{ backgroundImage: `url(${config?.page_bg || '/uploads/page_bg.png'})` }">
            <div v-for="(item, index) in config?.services" :key="index" class="part_container">
                <div class="item_title">
                    <img icon :src="`${item.icon}`" alt="" srcset="">
                    <span class="name">{{ item.name }}</span>
                </div>
                <div class="item_container">
                    <div v-for="(n, i) in item?.part" :key="i" class="item">
                        <div class="icon_container">
                            <img icon :src="`${n.icon}`" alt="" srcset="">
                        </div>
                        <div class="name_container">
                            <p class="name">{{ n.name }}</p>
                            <NuxtLink
class="routerLink"
                                :to="`/service_detail/${encodeURIComponent(item.name)}/${encodeURIComponent(n.name)}`">
                                <p class="detail">了解详情→</p>
                            </NuxtLink>
                        </div>
                        <img class="hover_img active" src="/images/h54.png" alt="" srcset="">
                    </div>
                </div>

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
    padding: 7.8rem;
    box-sizing: border-box;

    .part_container {
        .item_title {
            display: flex;
            margin-bottom: 2.2rem;
            margin-top: 4.4rem;

            img {
                width: 2.3rem;
                height: 2.3rem;
            }

            .name {
                font-size: 1.8rem;
                margin-left: 0.85rem;
                font-weight: 500;
            }
        }

        .item_container {
            display: flex;
            flex-direction: row;
            flex-wrap: wrap;

            .item {
                display: flex;
                min-width: 370px;
                width: 25vw;
                align-items: center;
                margin-right: 1.5rem;
                margin-bottom: 1.7rem;
                padding: 1.4rem;
                box-sizing: border-box;
                //外阴影
                border-radius: 0.8rem;
                box-shadow: 0 0 0.5rem rgba(0, 0, 0, 0.04);
                position: relative;

                &:hover {
                    .hover_img {
                        opacity: 1;
                    }
                }

                .icon_container {
                    width: 3.3rem;
                    height: 3.3rem;
                    background-color: rgba(223, 173, 39, 0.2);
                    // 不透明度
                    border-radius: 0.5rem;
                    display: flex;
                    justify-content: center;
                    align-items: center;

                    img {
                        display: block;
                        width: 1.5rem;
                        height: 1.5rem;
                    }
                }

                .name_container {
                    margin-left: 1.5rem;

                    .name {
                        line-height: 2rem;
                        font-size: 1.25rem;
                        font-weight: 400;
                    }

                    .detail {
                        line-height: 2rem;
                        font-size: 1rem;
                        font-weight: 400;
                    }
                }

                .hover_img {
                    position: absolute;
                    width: 4.4271rem;
                    height: 4.4271rem;
                    right: 0;
                    bottom: 0;
                    opacity: 0.3;
                    transition: opacity 0.3s ease-in-out;
                }
            }
        }
    }
}

@media screen and (max-width: 768px) {
    .index_2 {
        padding: 2rem !important;
    }
}
</style>
