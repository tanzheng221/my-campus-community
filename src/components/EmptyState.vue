<template>
  <view class="empty-state-container">
    <uni-icons type="info" size="48" color="#999999"></uni-icons>
    <text class="message">{{ message }}</text>
  </view>
</template>

<script setup>
defineProps({
  message: {
    type: String,
    default: '暂无相关内容，快来发表第一条动态吧~'
  }
});
</script>

<style lang="scss" scoped>
.empty-state-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80rpx 0;
  
  .message {
    margin-top: 16rpx;
    font-size: 26rpx;
    color: #999999; 
    text-align: center;
  }
}
</style>