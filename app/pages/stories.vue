<script lang="ts" setup>
const config = ref();
//获取页面内容
async function getPageContent() {
    const data = await $fetch("/api/page3");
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
            <div v-for="(item, index) in config?.stories" :key="index" class="part_container">
                <div class="group">
                    <div class="story_desc">
                        <NuxtLink class="routerLink" :to="`/stories_detail/${encodeURIComponent(item.name)}`">
                            <p
class="name part_title" :style="{
                                fontSize: `${Math.round(item.name_font_size || 2.1)}rem`,
                                fontFamily: item.name_font_family,
                                fontWeight: item.name_font_weight
                            }">
                                {{ item.name }}
                            </p>
                        </NuxtLink>
                        <p class="line" />

                        <p
v-dompurify-html="item.content" class="content" :style="{
                            fontSize: `${item.content_font_size}rem`,
                            fontFamily: item.content_font_family,
                            fontWeight: item.content_font_weight
                        }" />
                    </div>
                    <div class="story_img">
                        <img :src="`${item.image}`" alt="" srcset="">
                    </div>
                </div>
                <div />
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
    min-height: 27rem;
    padding: 9rem;
    text-align: center;
    box-sizing: border-box;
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

    .part_container {
        &:nth-child(odd) {
            .group {
                flex-direction: row;
            }
        }

        &:nth-child(even) {
            .group {
                flex-direction: row-reverse;
            }
        }

        .group {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            align-items: center;
            width: 100%;

            .story_desc,
            .story_img {
                width: 50%;
                min-width: 40rem;
            }

            .story_desc {
                box-sizing: border-box;
                padding: 6rem 8rem;


                .line {
                    display: block;
                    width: 3rem;
                    height: 3.001px;
                    background-color: #DFAD27;
                    margin: 2rem 0;
                }
            }

            .story_img {
                img {
                    width: 100%;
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
