<template>
  <view class="article-card" @click="goToDetail">
    <view class="card-header">
      <view class="auth-info">
        <image class="avatar" :src="article.user ? article.user.avatar : article.avatar" mode="aspectFill"></image>
        <view class="meta-txt">
          <text class="nickname">{{ article.user ? article.user.nickname : article.nickname }}</text>
          <text class="time">{{ article.createTime || article.time }}</text>
        </view>
      </view>
      
      <view 
        class="delete-btn" 
        v-if="isMyArticle" 
        @click.stop="handleDelete"
      >
        <uni-icons type="trash" size="14" color="#FA5151"></uni-icons>
        <text class="del-txt">删除</text>
      </view>
      
      <view class="tag-badge" v-else-if="article.tags && article.tags.length > 0">
        {{ article.tags[0] }}
      </view>
    </view>

    <view class="card-content">
      <text class="title">{{ article.title }}</text>
      <text class="summary">{{ article.summary }}</text>
    </view>

    <view class="card-footer">
      <view class="left-metrics">
        <view class="metric-item">
          <uni-icons type="eye" size="16" color="#888888" class="icon-space"></uni-icons>
          <text class="num-txt">{{ article.views || 0 }} 浏览</text>
        </view>
        <view class="metric-item">
          <uni-icons type="chatbubble" size="15" color="#888888" class="icon-space"></uni-icons>
          <text class="num-txt">{{ article.commentCount || 0 }} 评论</text>
        </view>
      </view>
      
      <view class="right-like" @click.stop="handleLike">
        <uni-icons 
          type="hand-up" 
          size="16" 
          :color="article.isLiked ? '#2F6BFF' : '#666666'"
          class="icon-space"
        ></uni-icons>
        <text class="like-txt" :class="{ 'liked': article.isLiked }">
          {{ article.likeCount || 0 }}
        </text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue';
import { useCommunityStore } from '@/store/community';
import uniIcons from '@dcloudio/uni-ui/lib/uni-icons/uni-icons.vue';

const props = defineProps({
  article: {
    type: Object,
    required: true
  }
});

const store = useCommunityStore();

// 智能鉴权：判断这条动态是不是我自己发的
const isMyArticle = computed(() => {
  const hasUserNickname = props.article.user?.nickname === '大碗干饭魂';
  const isDirectMine = props.article.nickname === '大碗干饭魂' || props.article.isMine === true;
  return hasUserNickname || isDirectMine;
});

// 跳转详情
const goToDetail = () => {
  uni.navigateTo({
    url: `/pages/detail/detail?id=${props.article.id}`
  });
};

// 一键点赞/取消点赞
const handleLike = () => {
  store.likeArticle(props.article.id);
};

// 删除交互
const handleDelete = () => {
  uni.showModal({
    title: '提示',
    content: '确定要永久删除这条校园动态吗？',
    confirmColor: '#FA5151',
    success: (res) => {
      if (res.confirm) {
        store.deleteArticle(props.article.id);
      }
    }
  });
};
</script>

<style lang="scss" scoped>
.article-card {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.02);

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20rpx;

    .auth-info {
      display: flex;
      align-items: center;

      .avatar {
        width: 68rpx;
        height: 68rpx;
        border-radius: 50%;
        margin-right: 16rpx;
        background-color: #eee;
      }

      .meta-txt {
        display: flex;
        flex-direction: column;
        
        .nickname { font-size: 26rpx; font-weight: bold; color: #111111; }
        .time { font-size: 22rpx; color: #999999; margin-top: 4rpx; }
      }
    }

    .tag-badge {
      font-size: 22rpx;
      color: #2F6BFF;
      background-color: #EBF1FF;
      padding: 6rpx 16rpx;
      border-radius: 8rpx;
    }

    .delete-btn {
      display: flex;
      align-items: center;
      gap: 6rpx;
      padding: 8rpx 18rpx;
      background-color: #FFF2F2;
      border-radius: 26rpx;
      transition: all 0.2s ease;
      
      &:active {
        background-color: #FFE3E3;
        transform: scale(0.95);
      }
      
      .del-txt {
        font-size: 22rpx;
        color: #FA5151;
        font-weight: 500;
      }
    }
  }

  .card-content {
    margin-bottom: 24rpx;
    
    .title {
      font-size: 30rpx;
      font-weight: bold;
      color: #111111;
      line-height: 1.4;
      display: block;
      margin-bottom: 10rpx;
    }
    
    .summary {
      font-size: 26rpx;
      color: #555555;
      line-height: 1.5;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 3;
      overflow: hidden;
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
      
      .metric-item { 
        display: flex;
        align-items: center;
        
        .icon-space {
          margin-right: 8rpx;
          display: inline-flex;
          align-items: center;
        }
        
        .num-txt {
          font-size: 24rpx; 
          color: #888888; 
          line-height: 1;
        }
      }
    }
    
    .right-like {
      display: flex;
      align-items: center;
      cursor: pointer;
      padding: 6rpx 12rpx;
      border-radius: 12rpx;
      transition: background-color 0.1s ease;
      
      &:active {
        background-color: #f5f5f5;
      }
      
      .icon-space {
        margin-right: 6rpx;
        display: inline-flex;
        align-items: center;
      }
      
      .like-txt { 
        font-size: 24rpx; 
        color: #666666; 
        font-weight: 500;
        line-height: 1;
        
        &.liked {
          color: #2F6BFF;
        }
      }
    }
  }
}
</style>