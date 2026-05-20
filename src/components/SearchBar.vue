<template>
  <view class="search-bar-container">
    <view class="search-box">
      <uni-icons type="search" size="18" color="#999999"></uni-icons>
      <input 
        type="text" 
        v-model="searchQuery" 
        placeholder="搜索感兴趣的校园内容..." 
        placeholder-class="placeholder"
        @focus="onFocus"
        @confirm="onSearch"
      />
      <uni-icons v-if="searchQuery" type="clear" size="18" color="#ccc" @click="clearSearch"></uni-icons>
    </view>
    
    <button 
      v-if="searchQuery.trim() || isFocused" 
      class="search-btn cancel-style" 
      @click="onCancel"
    >取消</button>
    <button 
      v-else 
      class="search-btn" 
      @click="onSearch"
    >搜索</button>
  </view>
</template>

<script setup>
import { ref } from 'vue';
import uniIcons from '@dcloudio/uni-ui/lib/uni-icons/uni-icons.vue';
const searchQuery = ref('');
const isFocused = ref(false);

const emit = defineEmits(['search', 'clear']);

const onFocus = () => {
  isFocused.value = true;
  emit('search', ''); 
};

const onSearch = () => {
  if (!searchQuery.value.trim()) {
    onCancel();
    return;
  }
  isFocused.value = false;
  emit('search', searchQuery.value);
};

// 点击取消：不仅清空文字，还要通知首页彻底关闭遮罩！
const onCancel = () => {
  searchQuery.value = '';
  isFocused.value = false;
  emit('clear'); 
};

const clearSearch = () => {
  searchQuery.value = '';
  emit('clear'); // 点击小叉号也直接退回普通流
};
</script>

<style lang="scss" scoped>
.search-bar-container {
  display: flex;
  align-items: center;
  padding: 24rpx 32rpx; 
  background-color: #F7F8FA; 
  gap: 16rpx;

  .search-box {
    flex: 1;
    display: flex;
    align-items: center;
    background-color: #ffffff;
    padding: 0 24rpx;
    height: 72rpx;
    border-radius: 16rpx; 
    
    input {
      flex: 1;
      margin-left: 12rpx;
      font-size: 28rpx;
      color: #111111;
    }
    .placeholder { color: #999999; }
  }

  .search-btn {
    width: 120rpx;
    height: 72rpx;
    line-height: 72rpx;
    background-color: #2F6BFF; 
    color: #ffffff;
    font-size: 26rpx;
    border-radius: 16rpx;
    padding: 0;
    margin: 0;
    border: none;
    &::after { border: none; }
    
    &.cancel-style {
      background-color: transparent;
      color: #666666;
      font-weight: 500;
    }
  }
}
</style>