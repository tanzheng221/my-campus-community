<template>
  <view class="skeleton-card">
    <view class="card-header">
      <view class="auth-info">
        <view class="skeleton-avatar"></view>
        <view class="meta-txt">
          <view class="skeleton-nickname"></view>
          <view class="skeleton-time"></view>
        </view>
      </view>
      <view class="skeleton-badge"></view>
    </view>

    <view class="card-content">
      <view class="skeleton-title"></view>
      <view class="skeleton-summary"></view>
      <view class="skeleton-summary short"></view>
    </view>

    <view class="card-footer">
      <view class="left-metrics">
        <view class="skeleton-metric"></view>
        <view class="skeleton-metric"></view>
      </view>
      <view class="skeleton-like"></view>
    </view>
  </view>
</template>

<script setup>
defineProps({
  animation: {
    type: String,
    default: 'shimmer'
  }
});
</script>

<style lang="scss" scoped>
@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}

.skeleton-card {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.02);

  .skeleton-avatar,
  .skeleton-nickname,
  .skeleton-time,
  .skeleton-badge,
  .skeleton-title,
  .skeleton-summary,
  .skeleton-metric,
  .skeleton-like {
    background: linear-gradient(
      90deg,
      #F0F0F0 25%,
      #E8E8E8 50%,
      #F0F0F0 75%
    );
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
    border-radius: 8rpx;
  }

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20rpx;

    .auth-info {
      display: flex;
      align-items: center;

      .skeleton-avatar {
        width: 68rpx;
        height: 68rpx;
        border-radius: 50%;
        margin-right: 16rpx;
      }

      .meta-txt {
        display: flex;
        flex-direction: column;

        .skeleton-nickname {
          width: 120rpx;
          height: 26rpx;
          margin-bottom: 8rpx;
        }

        .skeleton-time {
          width: 80rpx;
          height: 22rpx;
        }
      }
    }

    .skeleton-badge {
      width: 80rpx;
      height: 32rpx;
      border-radius: 8rpx;
    }
  }

  .card-content {
    margin-bottom: 24rpx;

    .skeleton-title {
      width: 85%;
      height: 32rpx;
      margin-bottom: 12rpx;
    }

    .skeleton-summary {
      width: 100%;
      height: 24rpx;
      margin-bottom: 8rpx;

      &.short {
        width: 60%;
      }
    }
  }

  .card-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1rpx solid #F2F3F5;
    padding-top: 20rpx;

    .left-metrics {
      display: flex;
      gap: 32rpx;

      .skeleton-metric {
        width: 100rpx;
        height: 24rpx;
      }
    }

    .skeleton-like {
      width: 60rpx;
      height: 24rpx;
    }
  }
}
</style>
