<script lang="ts" setup>
//获取页面内容，使用useAsyncData实现SSR
const { data: config } = await useAsyncData('pageContent', () => {
  return $fetch("/api/page1");
});
</script>

<template>
  <div>
    <div :style="{ backgroundImage: `url(${config[0]?.image})` }" class="index_1">
      <p
class="name" :style="{
        fontSize: `${config[0]?.name_font_size}rem`,
        fontFamily: config[0]?.name_font_family, color: config[1]?.name_color,
        fontWeight: config[0]?.name_font_weight
      }">{{ config[0]?.name }}</p>
      <p
class="content" :style="{
        fontSize: `${config[0]?.content_font_size}rem`,
        fontFamily: config[0]?.content_font_family,
        fontWeight: config[0]?.content_font_weight
      }">{{ config[0]?.content }}</p>
    </div>
    <div class="index_2" :style="{ backgroundImage: `url(${config[0]?.page_bg || '/uploads/page_bg.png'})` }">
      <div class="index_2_1 common">
        <div class="content_left">
          <p
class="vertical vertical_name phone_display_none" :style="{
            fontSize: `${config[1]?.name_font_size}rem`,
            fontFamily: config[1]?.name_font_family, color: config[1]?.name_color,
            fontWeight: config[1]?.name_font_weight
          }">{{ config[1]?.name }}</p>
          <p class="vertical name_en phone_display_none">{{ config[1]?.name_en }}</p>
          <div class="group">
            <p
class="name part_title" :style="{
              fontSize: `${Math.round(config[1]?.name_font_size / 1.2)}rem`,
              fontFamily: config[1]?.name_font_family, color: config[1]?.name_color,
              fontWeight: config[1]?.name_font_weight
            }">{{ config[1]?.name }}</p>
            <p
class="content" :style="{
              fontSize: `${config[1]?.content_font_size}rem`,
              fontFamily: config[1]?.content_font_family, color: config[1]?.content_color,
              fontWeight: config[1]?.content_font_weight
            }">{{ config[1]?.content }}</p>
            <img class="more" src="/images/Link.png" alt="" srcset="">
          </div>
        </div>
        <div class="content_right">
          <img :src="`${config[1]?.image}`" alt="动态加载的图片" srcset="">
        </div>
        <div class="en">
          <p class="image_en1">{{ config[1]?.image_en1 }}</p>
          <p class="image_en2">{{ config[1]?.image_en2 }}</p>
        </div>
      </div>
      <div class="index_2_2 common">
        <div class="content_left">
          <div class="group">
            <p
class="name part_title" :style="{
              fontSize: `${Math.round(config[2]?.name_font_size / 1.2)}rem`,
              fontFamily: config[2]?.name_font_family, color: config[2]?.name_color,
              fontWeight: config[2]?.name_font_weight
            }">{{ config[2]?.name }}</p>
            <p
class="content" :style="{
              fontSize: `${config[2]?.content_font_size}rem`,
              fontFamily: config[2]?.content_font_family, color: config[2]?.content_color,
              fontWeight: config[2]?.content_font_weight
            }">{{ config[2]?.content }}</p>
            <img class="more" src="/images/Link.png" alt="" srcset="">
          </div>
        </div>
        <div class="content_right">
          <img :src="`${config[2]?.image}`" alt="动态加载的图片" srcset="">
        </div>
        <div class="en">
          <p class="image_en1">{{ config[2]?.image_en1 }}</p>
          <p class="image_en2">{{ config[2]?.image_en2 }}</p>
        </div>
      </div>
      <div class="index_2_3 common">
        <div class="content_left">
          <p
class="vertical vertical_name phone_display_none" :style="{
            fontSize: `${config[3]?.name_font_size}rem`,
            fontFamily: config[3]?.name_font_family, color: config[3]?.name_color,
            fontWeight: config[3]?.name_font_weight
          }">{{ config[3]?.name }}</p>
          <p class="vertical name_en phone_display_none">{{ config[3]?.name_en }}</p>
          <div class="group">
            <p
class="name part_title" :style="{
              fontSize: `${Math.round(config[3]?.name_font_size / 1.2)}rem`,
              fontFamily: config[3]?.name_font_family, color: config[3]?.name_color,
              fontWeight: config[3]?.name_font_weight
            }">{{ config[3]?.name }}</p>
            <p
class="content" :style="{
              fontSize: `${config[3]?.content_font_size}rem`,
              fontFamily: config[3]?.content_font_family, color: config[3]?.content_color,
              fontWeight: config[3]?.content_font_weight
            }">{{ config[3]?.content }}</p>
            <img class="more" src="/images/Link.png" alt="" srcset="">
          </div>
        </div>
        <div class="content_right">
          <img :src="`${config[3]?.image}`" alt="动态加载的图片" srcset="">
        </div>
      </div>
      <div class="index_2_4 common">
        <div class="content_left">
          <p
class="vertical vertical_name phone_display_none" :style="{
            fontSize: `${config[4]?.name_font_size}rem`,
            fontFamily: config[4]?.name_font_family, color: config[4]?.name_color,
            fontWeight: config[4]?.name_font_weight
          }">{{ config[4]?.name }}</p>
          <p class="vertical name_en phone_display_none">{{ config[4]?.name_en }}</p>
          <div class="group">
            <p
class="name part_title" :style="{
              fontSize: `${Math.round(config[4]?.name_font_size / 1.2)}rem`,
              fontFamily: config[4]?.name_font_family, color: config[4]?.name_color,
              fontWeight: config[4]?.name_font_weight
            }">{{ config[4]?.name }}</p>
            <el-carousel :interval="4000" type="card" arrow="always" class="carousel_container" height="293px">
              <el-carousel-item v-for="item in config[4]?.rows" :key="item" class="carousel_item">
                <img width="100%" :src="`${item.image}`" alt="" srcset="">
                <h3 text="2xl" justify="center">{{ item.name }}</h3>
                <h4 text="2xl" justify="center">{{ item.desc }}</h4>
              </el-carousel-item>
            </el-carousel>
            <div class="more_container">
              <img class="more" src="/images/Link.png" alt="" srcset="">
            </div>
          </div>
        </div>
        <div class="content_right">
          <p
class="vertical vertical_name phone_display_none" :style="{
            fontSize: `${config[5]?.name_font_size}rem`,
            fontFamily: config[5]?.name_font_family, color: config[5]?.name_color,
            fontWeight: config[5]?.name_font_weight
          }">{{ config[5]?.name }}</p>
          <p class="vertical name_en phone_display_none">{{ config[5]?.name_en }}</p>
          <div class="group">
            <p
class="name part_title" :style="{
              fontSize: `${Math.round(config[5]?.name_font_size / 1.2)}rem`,
              fontFamily: config[5]?.name_font_family, color: config[5]?.name_color,
              fontWeight: config[5]?.name_font_weight
            }">{{ config[5]?.name }}</p>
            <div class="anli_container">
              <div v-for="(item, index) in config[5]?.rows" :key="index" class="content content_5">
                <div class="content_5_title">{{ item.title }}</div>
                <div>
                  <div class="content_5_date">{{ item.date }}</div>
                  <div class="content_5_desc">{{ item.content }}</div>
                </div>
              </div>
            </div>
            <div class="more_container">
              <img class="more" src="/images/Link.png" alt="" srcset="">
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<style scoped lang="scss">
.vertical {
  writing-mode: sideways-rl;
  margin-right: 1.5rem;
  max-height: 350px;
}

.index_1 {
  width: 100%;
  background-size: cover;
  height: 60rem;
  display: flex;
  flex-direction: row-reverse;
  justify-content: center;
  //内容垂直居中
  align-items: center;

  p {
    height: 16.7rem;
    writing-mode: vertical-rl;
    text-orientation: upright;
  }

  .name {
    //字间距
    letter-spacing: 0.5rem;
    min-height: 350px;
    margin-left: 1.5rem;
    text-align: center;
  }

  .content {
    //字间距
    letter-spacing: 0.23rem;
    min-height: 293px;
    //行间距
  }

}

@media screen and (max-width: 768px) {
  .index_2 {
    padding: 12px !important;

    .common {
      .en {
        p {
          font-size: 18px !important;
        }
      }
    }

    .group {
      position: relative;

      .more {
        position: absolute;
        width: 7rem !important;
        top: 1rem;
        right: 0;
      }
    }

    .content_right {
      margin: 0 auto !important;
    }
  }

  .phone_display_none {
    display: none !important;
  }

  .part_title {
    margin-left: 33px;
  }

  .index_1 {
    flex-direction: column !important;
    justify-content: center;
    padding: 0 1.2rem;
    box-sizing: border-box;

    p {
      //变成横向排列
      writing-mode: horizontal-tb;
      text-orientation: upright;
      height: auto;
      min-height: 0 !important;
    }
  }
}

@media screen and (min-width: 768px) {
  .index_2_4 {
    .part_title {
      display: none !important;
    }
  }
}

.index_2 {
  padding-top: 5rem;

  .common {
    padding-top: 5rem;
    width: 100%;
    max-height: 60rem;
    height: auto;
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    margin-bottom: 2rem;
    position: relative;

    .content_left {
      display: flex;
      margin: 0 auto;

      .vertical_name {
        margin-right: 1.5rem;
        margin-left: 4rem;
      }

      .name_en {
        font-size: 24px;
        color: #1B2E6E;
        font-weight: 400;
        margin-top: 6rem;
        //字体间距
        letter-spacing: 3px;
        margin-right: 4.5rem;
      }


      .group {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        align-items: flex-start;

        //靠左对齐
        .content {
          margin: 1rem auto;
          max-width: 35rem;
          width: 100%;
          //段首空两个字符
          text-indent: 2em;
          line-height: 2rem;
          //字体间距
          letter-spacing: 0.1rem;
        }

        .more {
          display: inline-block;
          max-width: 13rem;
          margin: 0;
          margin-bottom: 1rem;
        }
      }
    }

    .content_right {
      max-width: 710px;
      width: 100%;

      .more {
        display: inline-block;
        max-width: 13rem;
        margin: 0;
        margin-bottom: 1rem;
      }

      img {
        width: 100%;
      }

    }

    .en {
      position: absolute;
      bottom: -5rem;

      p {
        font-size: 3.65rem;
        color: rgba(27, 46, 110, 0.2);
        font-weight: 400;
        //字体间距
        letter-spacing: 0.36rem;
      }
    }
  }

  .index_2_1 {
    .en {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      right: 0;
    }
  }

  .index_2_2 {
    flex-direction: row-reverse;

    .en {
      left: 0;
    }
  }

  .index_2_3 {
    .content_left {
      .content {
        max-width: 35rem !important;
      }
    }
  }

  .index_2_4 {
    .more_container {
      width: 100%;
      display: flex;
      justify-content: flex-end;
    }

    .content_right {
      display: flex;
      margin: 1rem auto;

      .vertical_name {
        margin-right: 1.5rem;
        margin-left: 4rem;
      }

      .name_en {
        font-size: 24px;
        color: #1B2E6E;
        font-weight: 400;
        margin-top: 6rem;
        //字体间距
        letter-spacing: 3px;
        margin-right: 4.5rem;
      }


      .group {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        align-items: flex-start;
        width: 100%;

        //靠左对齐
        .content {
          margin: 0 auto;
          max-width: 35rem;
          width: 100%;
          //段首空两个字符
          text-indent: 2em;
          line-height: 2rem;
          //字体间距
          letter-spacing: 0.1rem;
        }

        .anli_container {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          align-items: flex-start;
          width: 100%;
          max-height: 18.75rem;
          overflow: auto;
          //隐藏滚动条并兼容各种浏览器
          -ms-overflow-style: none;
          scrollbar-width: none;

          ::-webkit-scrollbar {
            display: none;
          }


          .content_5 {
            display: flex;
            justify-content: start;
            align-items: center;
            color: #2F0F09;

            .content_5_title {
              font-size: 10px;
              font-weight: 400;
              background-color: #EDEAE2;
              width: 7.8rem;
              overflow: hidden;
              text-overflow: ellipsis;

            }

            .content_5_date {
              font-size: 10px;
            }

            .content_5_desc {
              min-width: 6.8rem;
              font-size: 13px;
            }
          }
        }

      }
    }

    .content_left {
      display: flex;
      margin: 1rem auto;

      .group {
        display: flex;
        flex-direction: column;
        justify-content: space-between;

        /* 隐藏默认图标 */
        :deep(.el-carousel__arrow i) {
          display: none;
        }

        :deep(.el-carousel__arrow) {
          width: 82px;
          height: 23px;
          background-color: transparent;
          /* 移除背景色 */
          border-radius: 50%;
          top: 40% !important;
        }

        :deep(.el-carousel__arrow--right) {
          right: 0 !important;
        }

        :deep(.el-carousel__arrow--left) {
          left: 0 !important;
        }

        /* 通用样式 */
        :deep(.el-carousel__arrow--left)::after,
        :deep(.el-carousel__arrow--right)::after {
          content: '';
          display: block;
          width: 82px;
          height: 23px;
          background-size: contain;
          background-repeat: no-repeat;
          background-position: center;
        }

        /* 左箭头图片 */
        :deep(.el-carousel__arrow--left)::after {
          background-image: url('/images/prve.png');
          background-size: cover;
          left: 0 !important;
        }

        /* 右箭头图片 */
        :deep(.el-carousel__arrow--right)::after {
          background-image: url('/images/next.png');
          right: 0 !important;
        }

        .carousel_container {
          width: 100vw;
          box-sizing: border-box;
          max-width: 35rem !important;
          height: 15rem !important;
          padding: 0 2.5rem !important;
        }

        :deep(.el-carousel__indicators) {
          display: none !important;
        }

        .carousel_item {
          width: 11rem !important;
          height: 15rem !important;

          h3 {
            margin: 0;
          }
        }
      }
    }
  }
}
</style>
