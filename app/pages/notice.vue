<script lang="ts" setup>
const currentPage = ref(1);
const pageSize = ref(5);

//获取页面内容，使用useAsyncData实现服务端加载
const { data: config } = await useAsyncData('noticeContent', () => {
  return $fetch("/api/page4");
});

// 计算当前页的数据
const dataList = computed(() => {
  if (!config.value?.notices) return [];
  return config.value.notices.slice((currentPage.value - 1) * pageSize.value, currentPage.value * pageSize.value);
});

//翻页
function getList(page: number) {
    currentPage.value = page;
}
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
            <div v-for="(item, index) in dataList" :key="index" class="part_container">
                <div class="notice_img">
                    <NuxtLink :to="`/notice_detail/${encodeURIComponent(item.title)}`">
                        <img :src="`${item.image}`" alt="">
                    </NuxtLink>
                </div>
                <div class="notice_desc">
                    <p class="notice_date">{{ item.date }}</p>

                    <p v-dompurify-html="item.content" class="notice_content" />
                </div>
            </div>
            <el-pagination
:page-size="5" :pager-count="11" :layout="'prev, pager, next'"
                :total="config?.notices.length || 0" :hide-on-single-page="true" class="pagination"
                @current-change="getList" />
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
    box-sizing: border-box;
    padding: 5rem 10rem;

    .part_container {
        display: flex;
        justify-content: center;
        margin-top: 5.5rem;

        .notice_desc {
            margin-left: 2.5rem;
            min-width: 180px;

            .notice_date {
                font-size: 0.8rem;
                font-weight: 500;
            }

            .notice_content {
                font-size: 0.8rem;
                font-weight: 400;
                text-indent: 2rem;
            }
        }

        .notice_img {
            width: 50rem;
            min-width: 135px;
            max-width: 335px;

            img {
                width: 100%;
                height: 100%;
            }
        }
    }

    .pagination {
        display: flex;
        justify-content: center;
    }
}

@media screen and (max-width: 768px) {
    .index_2 {
        padding: 2rem !important;
    }
}
</style>
