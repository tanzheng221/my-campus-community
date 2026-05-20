<template>
  <view class="comment-list-component">
    <view class="comment-item" v-for="comment in list" :key="comment.id">
      <image class="avatar" :src="comment.avatar" mode="aspectFill"></image>
      <view class="content-box">
        <view class="meta-row">
          <text class="nickname">{{ comment.nickname }}</text>
          <text class="time">{{ comment.time }}</text>
        </view>
        <text class="comment-text">{{ comment.content }}</text>

        <view class="replies-wrapper" v-if="comment.replies && comment.replies.length > 0">
          <view class="reply-line" v-for="reply in comment.replies" :key="reply.id">
            <text class="reply-user">{{ reply.nickname }}</text>
            <text class="reply-split"> 回复 </text>
            <text class="reply-target">@{{ reply.replyTo }}</text>
            <text class="reply-content">：{{ reply.content }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
defineProps({
  list: {
    type: Array,
    default: () => []
  }
});
</script>

<style lang="scss" scoped>
.comment-list-component {
  padding: 0 32rpx; // 页面边距 32rpx

  .comment-item {
    display: flex;
    margin-bottom: 24rpx; // 模块间距 24rpx
    
    .avatar {
      width: 64rpx;
      height: 64rpx;
      border-radius: 50%;
      margin-right: 16rpx;
      background-color: #eee;
    }

    .content-box {
      flex: 1;
      
      .meta-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 8rpx;

        .nickname {
          font-size: 26rpx;
          color: #111111;
          font-weight: 500;
        }
        .time {
          font-size: 22rpx;
          color: #999999; // 辅助文字颜色
        }
      }

      .comment-text {
        font-size: 28rpx;
        color: #111111;
        line-height: 1.5;
      }

      .replies-wrapper {
        background-color: #F7F8FA; // 页面背景色规范
        border-radius: 16rpx; // 圆角 16px
        padding: 16rpx;
        margin-top: 12rpx;

        .reply-line {
          font-size: 26rpx;
          line-height: 1.6;
          margin-bottom: 6rpx;
          &:last-child { margin-bottom: 0; }

          .reply-user { color: #2F6BFF; font-weight: 500; } // 主色调联动
          .reply-target { color: #2F6BFF; }
          .reply-split { color: #999999; }
          .reply-content { color: #111111; }
        }
      }
    }
  }
}
</style>