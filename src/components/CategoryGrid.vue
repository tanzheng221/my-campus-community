<template>
  <view class="category-grid">
    <view 
      class="grid-item" 
      v-for="item in store.categories" 
      :key="item.id"
      :class="{ active: store.currentCategory === item.id }"
      @tap="store.setCategory(item.id)"
    >
      <view class="icon-wrapper">
        <uni-icons 
          :type="item.icon" 
          size="22" 
          :color="store.currentCategory === item.id ? '#ffffff' : '#2F6BFF'"
        ></uni-icons>
      </view>
      <text class="cate-name">{{ item.name }}</text>
    </view>
  </view>
</template>

<script setup>
import { useCommunityStore } from '@/store/community';
import uniIcons from '@dcloudio/uni-ui/lib/uni-icons/uni-icons.vue';

const store = useCommunityStore();
</script>

<style lang="scss" scoped>
.category-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr); // 4列宫格
  gap: 16rpx;
  padding: 20rpx 0;
  margin-top: 16rpx;
  margin-left: 32rpx;
  margin-right: 32rpx;

  .grid-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 16rpx 0;
    background: #ffffff;
    border-radius: 16rpx;
    transition: all 0.2s ease;

    .icon-wrapper {
      width: 70rpx;
      height: 70rpx;
      border-radius: 50%;
      background: rgba(47, 107, 255, 0.06);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
    }

    .cate-name {
      font-size: 24rpx;
      color: #111111;
      margin-top: 10rpx;
    }

    &.active {
      .icon-wrapper {
        background: #2F6BFF; // 激活时背景变蓝
      }
      .cate-name {
        color: #2F6BFF;
        font-weight: bold;
      }
    }
  }
}
</style>