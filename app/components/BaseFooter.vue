<script lang="ts" setup>
const { basicInfo } = await BasicInfo()
</script>

<template>
  <footer class="footer">
    <div class="information">
      <div class="link">
        <span>联系我们</span>
        <a :href="basicInfo.faceBook" target="_blank">
          <img src="/images/Facebook.png" alt="" srcset="">
        </a>
        <a :href="basicInfo.ins" target="_blank">
          <img src="/images/instagram.png" alt="" srcset="">
        </a>
      </div>
      <div style="text-transform: uppercase;">Copyright © 2025 All Rights Reserved.</div>
    </div>
    <div class="contacts">
      <div class="bg_container">
        <div class="imageBg_container">
          <div class="left_content">
            <p>联系人：{{ basicInfo.contacts }}</p>
            <p>联系方式：{{ basicInfo.phone }}</p>
          </div>
          <p class="right_content">{{ basicInfo.name }}</p>
        </div>
      </div>
    </div>
  </footer>
</template>
<style lang="scss" scoped>
@media screen and (max-width: 768px) {
  .information {
    margin-bottom: 1rem;
  }
}

.footer {
  width: 100%;
  min-height: 8.5rem;
  padding: 2rem 3rem;
  box-sizing: border-box;
  background-color: #EDEAE2;
  text-align: center;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  align-items: stretch;

  .information {
    height: 100%;
    display: flex;
    flex-direction: column;

    .link {
      display: flex;
      margin-bottom: 1rem;
    }

    img {
      margin-left: 2rem;
      width: 20px;
      height: 20px;
    }
  }

  .contacts {
    display: flex;
    height: 100%;

    /* 新增 */
    .bg_container {
      background-color: #2F0F09;
      min-width: 310px;
      height: 100%;
      min-height: 60px;
      margin-right: 4rem;

      .imageBg_container {
        display: flex;
        background-image: url('/images/chang.png');
        background-repeat: no-repeat;
        background-position: 0.8rem;
        justify-content: space-between;
        padding-right: 3rem;


        .left_content {
          margin-left: 2rem;
          margin-top: 1rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;

          p {
            color: #EDEAE2;
            font-weight: 400;
            font-size: 12px;
          }
        }

        .right_content {
          line-height: 2rem;
          padding-top: 1rem;
          font-size: 1.2rem;
          color: #EDEAE2;
          font-weight: 700;
        }
      }
    }
  }
}
</style>
