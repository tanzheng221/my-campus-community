<template>
  <view class="profile-container">
    <view class="user-card">
      <image class="avatar" :src="currentUser.avatar" mode="aspectFill" />
      <view class="user-meta">
        <text class="nickname">{{ currentUser.nickname }}</text>
        <text class="bio">{{ currentUser.bio }}</text>
      </view>
    </view>

    <view class="data-grid">
      <view class="data-item">
        <text class="num">{{ myArticlesCount }}</text>
        <text class="txt">我的动态</text>
      </view>
      <view class="data-item">
        <text class="num">{{ myLikesCount }}</text>
        <text class="txt">获得点赞</text>
      </view>
      <view class="data-item">
        <text class="num">5</text>
        <text class="txt">关注专栏</text>
      </view>
    </view>

    <view class="menu-list">
      <view class="menu-item" @click="handleFeatureTodo('匿名身份管理')">
        <view class="menu-left">
          <uni-icons type="eye-slash-filled" size="20" color="#2F6BFF"></uni-icons>
          <text class="menu-title">匿名身份管理</text>
        </view>
        <uni-icons type="right" size="16" color="#CCCCCC"></uni-icons>
      </view>

      <view class="menu-item" @click="handleFeatureTodo('收到评论与回复')">
        <view class="menu-left">
          <uni-icons type="chat-filled" size="20" color="#2F6BFF"></uni-icons>
          <text class="menu-title">收到评论与回复</text>
        </view>
        <uni-icons type="right" size="16" color="#CCCCCC"></uni-icons>
      </view>

      <view class="menu-item" @click="handleClearCache">
        <view class="menu-left">
          <uni-icons type="gear-filled" size="20" color="#2F6BFF"></uni-icons>
          <text class="menu-title">清除系统缓存</text>
        </view>
        <uni-icons type="right" size="16" color="#CCCCCC"></uni-icons>
      </view>
    </view>
  </view>
</template>

<script setup>
import { computed, ref } from 'vue';
import { useCommunityStore } from '@/store/community';
//引入 uni-icons 组件
import uniIcons from '@dcloudio/uni-ui/lib/uni-icons/uni-icons.vue';

const store = useCommunityStore();


const currentUser = ref({
  nickname: '大碗干饭魂',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120',
  bio: '干饭人，干饭魂，今天又是努力备考的一天！'
});


const myArticlesCount = computed(() => {
  return store.articles.filter(item => {
    const isOldDataMine = item.user?.nickname === currentUser.value.nickname;
    const isNewDataMine = item.nickname === currentUser.value.nickname || item.isMine === true;
    return isOldDataMine || isNewDataMine;
  }).length;
});

// 🚀 核心改进 3：动态累加“我发布的动态”获得的点赞总数
const myLikesCount = computed(() => {
  // 先把属于我的动态给捞出来
  const myArticles = store.articles.filter(item => {
    const isOldDataMine = item.user?.nickname === currentUser.value.nickname;
    const isNewDataMine = item.nickname === currentUser.value.nickname || item.isMine === true;
    return isOldDataMine || isNewDataMine;
  });
  
  // 累加求和所有喜欢数
  return myArticles.reduce((total, item) => total + (item.likeCount || 0), 0);
});

// 交互：清除缓存
const handleClearCache = () => {
  uni.showModal({
    title: '提示',
    content: '确定要清除本地缓存数据吗？',
    success: (res) => {
      if (res.confirm) {
        uni.showToast({
          title: '缓存清理成功',
          icon: 'success'
        });
      }
    }
  });
};

// 交互：未开放功能提示
const handleFeatureTodo = (title) => {
  uni.showToast({
    title: `${title}功能正在研发中...`,
    icon: 'none'
  });
};
</script>

<style lang="scss" scoped>
.profile-container {
  min-height: 100vh;
  background-color: #F7F8FA;
  padding: 30rpx;
}

.user-card {
  background: linear-gradient(135deg, #2F6BFF, #6894FF);
  border-radius: 24rpx;
  padding: 40rpx;
  display: flex;
  align-items: center;
  color: #ffffff;
  box-shadow: 0 8rpx 32rpx rgba(47, 107, 255, 0.15);
  margin-bottom: 30rpx;

  .avatar {
    width: 110rpx;
    height: 110rpx;
    border-radius: 50%;
    border: 4rpx solid rgba(255,255,255,0.6);
    margin-right: 24rpx;
    background-color: #f0f0f0;
  }

  .user-meta {
    display: flex;
    flex-direction: column;
    flex: 1;
    
    .nickname {
      font-size: 34rpx;
      font-weight: bold;
    }
    
    .bio {
      font-size: 24rpx;
      opacity: 0.8;
      margin-top: 10rpx;
      line-height: 1.4;
    }
  }
}

.data-grid {
  background: #ffffff;
  border-radius: 16rpx;
  padding: 30rpx 0;
  display: flex;
  margin-bottom: 30rpx;

  .data-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    border-right: 1rpx solid #F1F2F5;

    &:last-child { border-right: none; }

    .num {
      font-size: 36rpx;
      font-weight: bold;
      color: #111111;
    }
    .txt {
      font-size: 22rpx;
      color: #7A7E83;
      margin-top: 8rpx;
    }
  }
}

.menu-list {
  background: #ffffff;
  border-radius: 16rpx;
  padding: 0 30rpx;

  .menu-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 110rpx;
    border-bottom: 1rpx solid #F1F2F5;

    &:last-child { border-bottom: none; }

    &:active {
      background-color: #fafafa;
    }

    .menu-left {
      display: flex;
      align-items: center;
      gap: 20rpx; 
    }

    .menu-title {
      font-size: 28rpx;
      color: #222222;
    }
  }
}
</style>