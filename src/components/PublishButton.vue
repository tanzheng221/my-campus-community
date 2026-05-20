<template>
  <view class="publish-fab" @tap="goToPublish">
    <uni-icons class="plus-icon" type="plus-empty" size="22" color="#ffffff"></uni-icons>
    <text class="fab-text">发布</text>
  </view>
</template>

<script setup>

import uniIcons from '@dcloudio/uni-ui/lib/uni-icons/uni-icons.vue';

const goToPublish = () => {
  uni.navigateTo({
    url: '/pages/publish/publish'
  });
};
</script>

<style lang="scss" scoped>
.publish-fab {
  position: fixed;
  right: 40rpx;
  /* 适配了底部全面屏安全距离，非常专业 */
  bottom: calc(160rpx + env(safe-area-inset-bottom));
  width: 110rpx;
  height: 110rpx;
  background-color: #2F6BFF; 
  border-radius: 50%;
  
  
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  
  box-shadow: 0 8rpx 32rpx rgba(47, 107, 255, 0.3);
  z-index: 999;
  transition: all 0.2s ease;

  &:active {
    transform: scale(0.9);
    background-color: #1a56e0;
  }

  .plus-icon {
    line-height: 1;
    margin-bottom: 2rpx;
  }

  .fab-text {
    font-size: 20rpx;
    color: #ffffff;
    font-weight: bold;
    line-height: 1;
  }
}
</style>