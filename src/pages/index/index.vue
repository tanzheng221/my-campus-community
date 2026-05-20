<template>
  <view class="index-container">
    <SearchBar @search="handleSearch" @clear="handleClearSearch" />

    <view class="search-overlay" v-if="isSearching">
      <view class="suggestion-box" v-if="suggestions.length > 0">
        <view 
          class="suggest-item" 
          v-for="item in suggestions" 
          :key="item.id"
          @click="clickSuggest(item.title)"
        >
          <uni-icons type="search" size="14" color="#999"></uni-icons>
          <text class="suggest-text">{{ item.title }}</text>
        </view>
      </view>

      <view class="history-box" v-else>
        <view class="hot-search-section" v-if="hotSearchList.length > 0">
          <view class="section-header">
            <text class="section-title">热门搜索</text>
          </view>
          <view class="hot-tags">
            <text 
              class="hot-tag" 
              v-for="(item, index) in hotSearchList" 
              :key="index"
              @click="clickHistoryTag(item)"
            >{{ item }}</text>
          </view>
        </view>

        <view class="history-header">
          <text class="section-title">搜索历史</text>
          <uni-icons type="trash" size="16" color="#999" @click="clearHistory"></uni-icons>
        </view>
        <view class="history-tags" v-if="searchHistory.length > 0">
          <text 
            class="history-tag" 
            v-for="(tag, index) in searchHistory" 
            :key="index"
            @click="clickHistoryTag(tag)"
          >{{ tag }}</text>
        </view>
        <view class="empty-history" v-else>暂无搜索历史记录</view>
        <view class="close-mask-btn" @click="exitSearchPanel">返回内容流</view>
      </view>
    </view>

    <view v-if="!currentSearchQuery">
      <NewsBanner v-if="currentCategory === '0'" />
      <CategoryGrid />
    </view>

    <view class="content-stream">
      <view class="stream-header" v-if="currentSearchQuery">
        <text class="search-result-tips">“{{ currentSearchQuery }}” 的搜索结果：</text>
        <text class="clear-filter" @click="resetSearch">清除搜索</text>
      </view>

      <EmptyState v-if="displayArticles.length === 0" message="没有找到相关校园动态，换个关键词试试吧~" />

      <view v-else class="card-list">
        <ArticleCard 
          v-for="item in displayArticles" 
          :key="item.id" 
          :article="item" 
        />
      </view>
    </view>

    <PublishButton />
  </view>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { onPullDownRefresh } from '@dcloudio/uni-app';
import { useCommunityStore } from '@/store/community';

import SearchBar from '@/components/SearchBar.vue';
import EmptyState from '@/components/EmptyState.vue';
import NewsBanner from '@/components/NewsBanner.vue';
import CategoryGrid from '@/components/CategoryGrid.vue';
import ArticleCard from '@/components/ArticleCard.vue';
import PublishButton from '@/components/PublishButton.vue';
import uniIcons from '@dcloudio/uni-ui/lib/uni-icons/uni-icons.vue';
const store = useCommunityStore();

const currentSearchQuery = ref('');    
const isSearching = ref(false);        
const searchHistory = ref(uni.getStorageSync('search_history') || []); 
const suggestions = ref([]);           

const hotSearchList = ref(['四级备考', '食堂吐槽', '图书馆捞人', '放假通知', '2K游戏', '二次元', '校园八卦']);

const currentCategory = computed(() => store.currentCategory);

// 核心多级联动过滤
const displayArticles = computed(() => {
  let list = store.filteredArticles;
  if (currentSearchQuery.value.trim()) {
    const query = currentSearchQuery.value.toLowerCase();
    list = list.filter(article => 
      article.title.toLowerCase().includes(query) || 
      article.summary.toLowerCase().includes(query)
    );
  }
  return list;
});

// 执行检索并记录历史
const handleSearch = (query) => {
  const trimQuery = query ? query.trim() : '';
  if (!trimQuery) {
    // 当子组件聚焦但没输入内容时，拉起历史搜索面板遮罩
    isSearching.value = true;
    return;
  }
  currentSearchQuery.value = trimQuery;
  isSearching.value = false; // 隐藏面板，展示结果

  let history = [...searchHistory.value];
  history = history.filter(item => item !== trimQuery);
  history.unshift(trimQuery);
  if (history.length > 8) history.pop();
  searchHistory.value = history;
  uni.setStorageSync('search_history', history);
};

// 收到子组件的取消/清空信号时，重置数据并瞬间闭合历史记录遮罩
const handleClearSearch = () => {
  currentSearchQuery.value = '';
  suggestions.value = [];
  isSearching.value = false; // 瞬间闭合白色历史面板
};

const clickSuggest = (title) => { handleSearch(title); };
const clickHistoryTag = (tag) => { handleSearch(tag); };
const resetSearch = () => { currentSearchQuery.value = ''; suggestions.value = []; isSearching.value = false; };
const exitSearchPanel = () => { isSearching.value = false; };
const clearHistory = () => { searchHistory.value = []; uni.removeStorageSync('search_history'); };

watch(() => store.currentCategory, () => {
  currentSearchQuery.value = '';
});

onPullDownRefresh(() => {
  setTimeout(() => {
    uni.showToast({
      title: '刷新成功',
      icon: 'success',
      duration: 1000
    });
    uni.stopPullDownRefresh();
  }, 800);
});
</script>

<style lang="scss" scoped>
.index-container {
  background-color: #F7F8FA;
  min-height: 100vh;
  position: relative;

  padding-left: 0;
  padding-right: 0;
  box-sizing: border-box;
}

.search-overlay {
  position: absolute;
  top: 110rpx;
  left: 0;
  width: 100%;
  background-color: #ffffff;
  z-index: 99;
  padding: 24rpx 32rpx;
  box-sizing: border-box;
  min-height: calc(100vh - 110rpx);
  box-shadow: 0 10rpx 20rpx rgba(0,0,0,0.05);

  .hot-search-section {
    margin-bottom: 30rpx;
    
    .section-header {
      margin-bottom: 16rpx;
    }

    .hot-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 16rpx;

      .hot-tag {
        font-size: 24rpx;
        color: #2F6BFF;
        background-color: #EBF1FF;
        padding: 10rpx 24rpx;
        border-radius: 30rpx;
      }
    }
  }

  .history-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20rpx;
    .section-title { font-size: 28rpx; font-weight: bold; color: #111111; }
  }

  .history-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 16rpx;
    margin-bottom: 40rpx;
    .history-tag { font-size: 24rpx; color: #666666; background-color: #F7F8FA; padding: 10rpx 24rpx; border-radius: 30rpx; }
  }

  .empty-history { font-size: 26rpx; color: #999999; padding: 30rpx 0; text-align: center; }
  .close-mask-btn { text-align: center; color: #2F6BFF; font-size: 26rpx; margin-top: 60rpx; padding: 20rpx; }
  
  .suggest-item {
    display: flex;
    align-items: center;
    padding: 24rpx 0;
    border-bottom: 1rpx solid #F7F8FA;
    .suggest-text { font-size: 28rpx; color: #444444; margin-left: 16rpx; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  }
}

.stream-header {
  display: flex;
  justify-content: space-between;
  padding: 16rpx 0rpx; /* 内部收紧 */
  font-size: 26rpx;
  .search-result-tips { color: #666; }
  .clear-filter { color: #2F6BFF; font-weight: bold; }
}

.content-stream { 
  margin-top: 24rpx; 
  padding-left: 32rpx;
  padding-right: 32rpx;
  box-sizing: border-box;
  width: 100%;
}
</style>