<template>
  <view class="banner-wrapper">
    <swiper 
      class="news-swiper" 
      circular 
      autoplay 
      indicator-dots 
      indicator-active-color="#2F6BFF"
      indicator-color="rgba(255,255,255,0.6)"
    >
      <swiper-item v-for="(img, index) in bannerImages" :key="index">
        <image :src="img" mode="aspectFill" class="banner-image" />
      </swiper-item>
    </swiper>
  </view>
</template>

<script setup>
import { ref } from 'vue';

const bannerImages = ref([
  
  'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&auto=format&fit=crop&q=60'
]);
</script>

<style lang="scss" scoped>
.banner-wrapper {
  margin-bottom: 24rpx;
  border-radius: 16rpx;
  overflow: hidden; 
  box-shadow: 0 4rpx 12rpx rgba(0,0,0,0.05);
  margin-top: 16rpx;
  margin-left: 32rpx;
  margin-right: 32rpx;
}

.news-swiper {
  height: 280rpx;
}

.banner-image {
  width: 100%;
  height: 100%;
}
</style>