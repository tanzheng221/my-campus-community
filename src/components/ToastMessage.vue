<template>
  <transition name="toast-fade">
    <view v-if="visible" class="toast-container" :class="`toast-${type}`">
      <uni-icons 
        v-if="type === 'success'" 
        type="checkmark" 
        size="20" 
        color="#ffffff"
      ></uni-icons>
      <uni-icons 
        v-else-if="type === 'error'" 
        type="close" 
        size="20" 
        color="#ffffff"
      ></uni-icons>
      <uni-icons 
        v-else-if="type === 'warning'" 
        type="info" 
        size="20" 
        color="#ffffff"
      ></uni-icons>
      <uni-icons 
        v-else 
        type="info" 
        size="20" 
        color="#ffffff"
      ></uni-icons>
      <text class="toast-text">{{ message }}</text>
    </view>
  </transition>
</template>

<script setup>
import { ref, watch } from 'vue';
import uniIcons from '@dcloudio/uni-ui/lib/uni-icons/uni-icons.vue';

const props = defineProps({
  message: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    default: 'info',
    validator: (val) => ['success', 'error', 'warning', 'info'].includes(val)
  },
  duration: {
    type: Number,
    default: 2000
  },
  visible: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['update:visible']);

watch(() => props.visible, (newVal) => {
  if (newVal && props.duration > 0) {
    setTimeout(() => {
      emit('update:visible', false);
    }, props.duration);
  }
});
</script>

<style lang="scss" scoped>
.toast-container {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: rgba(0, 0, 0, 0.75);
  padding: 24rpx 40rpx;
  border-radius: 16rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  max-width: 80%;

  .toast-text {
    color: #ffffff;
    font-size: 28rpx;
    margin-top: 12rpx;
    text-align: center;
    line-height: 1.4;
  }
}

.toast-success {
  background-color: rgba(47, 107, 255, 0.9);
}

.toast-error {
  background-color: rgba(250, 81, 81, 0.9);
}

.toast-warning {
  background-color: rgba(255, 136, 0, 0.9);
}

.toast-info {
  background-color: rgba(0, 0, 0, 0.75);
}

.toast-fade-enter-active,
.toast-fade-leave-active {
  transition: opacity 0.3s ease;
}

.toast-fade-enter-from,
.toast-fade-leave-to {
  opacity: 0;
}
</style>
