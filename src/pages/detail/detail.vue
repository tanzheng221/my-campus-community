<template>
  <view class="detail-container" v-if="article">
    <view class="article-header">
      <text class="title">{{ article.title }}</text>
      <view class="user-info">
        <image class="avatar" :src="article.user.avatar" mode="aspectFill"></image>
        <text class="nickname">{{ article.user.nickname }}</text>
        <text class="time">{{ article.createTime }}</text>
      </view>
    </view>
    
    <view class="article-content">
      <text class="summary-text">{{ article.summary }}</text>
      <image v-if="article.cover" class="cover-img" :src="article.cover" mode="widthFix"></image>
    </view>

    <view class="tags-row">
      <text class="tag" v-for="(tag, index) in article.tags" :key="index"># {{ tag }}</text>
    </view>

    <view class="comment-section">
      <view class="section-title">全部评论 ({{ commentList.length }})</view>
      
      <EmptyState 
        v-if="commentList.length === 0" 
        message="还没有同学评论，快来抢沙发吧..." 
      />

      <CommentList v-else :list="commentList" />
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import { useCommunityStore } from '@/store/community';

// 引入你刚刚创建好的两个标准规范组件
import CommentList from '@/components/CommentList.vue';
import EmptyState from '@/components/EmptyState.vue';

const store = useCommunityStore();
const articleId = ref('');

onLoad((options) => {
  if (options.id) {
    articleId.value = options.id;
    store.incrementViews(options.id);
  }
});

// 精准获取当前帖子对象
const article = computed(() => {
  return store.articles.find(item => item.id === articleId.value);
});

// 核心：从 store 捞取评论，完美兼容 'art_101' 到 '101' 的 Key 转化
const commentList = computed(() => {
  // 如果 articleId 是 'art_101'，转换出纯数字部分 '101'
  const pureId = articleId.value.replace('art_', '');
  
  // 优先匹配纯数字 Key (如 '101')，如果未来改了带前缀的也兼容
  return store.comments[pureId] || store.comments[articleId.value] || [];
});
</script>

<style scoped>
/* 保持页面原汁原味的基础排版，不需要依赖全局样式 */
.detail-container { padding: 30rpx; background: #fff; min-height: 100vh; }
.title { font-size: 38rpx; font-weight: bold; color: #111111; line-height: 1.4; display: block; margin-bottom: 20rpx; }
.user-info { display: flex; align-items: center; margin-bottom: 30rpx; }
.avatar { width: 70rpx; height: 70rpx; border-radius: 50%; margin-right: 15rpx; }
.nickname { font-size: 28rpx; color: #444; font-weight: 500; flex: 1; }
.time { font-size: 24rpx; color: #999; }
.article-content { margin-bottom: 40rpx; }
.summary-text { font-size: 30rpx; color: #111111; line-height: 1.6; display: block; white-space: pre-wrap; }
.cover-img { width: 100%; border-radius: 12rpx; margin-top: 20rpx; }
.tags-row { display: flex; gap: 15rpx; margin-bottom: 40rpx; }
.tag { font-size: 24rpx; color: #2f6bff; background: #f0f5ff; padding: 6rpx 18rpx; border-radius: 30rpx; }

.comment-section { margin-top: 50rpx; border-top: 1rpx solid #eee; padding-top: 30rpx; }
.section-title { font-size: 32rpx; font-weight: bold; margin-bottom: 30rpx; color: #111111; }
</style>