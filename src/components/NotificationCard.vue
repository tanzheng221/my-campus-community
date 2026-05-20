<template>
  <view class="msg-card">
    <view class="msg-card-main">
      <image class="sender-avatar" :src="item.avatar" mode="aspectFill"></image>
      
      <view class="msg-body">
        <view class="msg-upper">
          <text class="sender-name">{{ item.senderName }}</text>
          <text class="send-time">{{ item.time }}</text>
        </view>
        <text class="msg-action-desc">{{ item.actionText }}</text>
        
        <view class="msg-quote-content" v-if="item.quoteText">
          {{ item.quoteText }}
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { defineProps } from 'vue';

// 声通知对象
defineProps({
  item: {
    type: Object,
    required: true,
    default: () => ({})
  }
});
</script>

<style lang="scss" scoped>
.msg-card {
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.02);

  .msg-card-main {
    display: flex;
  }

  .sender-avatar {
    width: 76rpx;
    height: 76rpx;
    border-radius: 50%;
    margin-right: 20rpx;
    background-color: #eee;
    flex-shrink: 0;
  }

  .msg-body {
    flex: 1;
    display: flex;
    flex-direction: column;

    .msg-upper {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8rpx;

      .sender-name {
        font-size: 28rpx;
        font-weight: bold;
        color: #111111;
      }

      .send-time {
        font-size: 22rpx;
        color: #999999;
      }
    }

    .msg-action-desc {
      font-size: 26rpx;
      color: #444444;
      line-height: 1.4;
      margin-bottom: 12rpx;
    }

    .msg-quote-content {
      background-color: #F7F8FA;
      border-radius: 8rpx;
      padding: 16rpx;
      font-size: 24rpx;
      color: #666666;
      line-height: 1.5;
      border-left: 6rpx solid #CDD4E4;
    }
  }
}
</style>