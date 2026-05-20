<template>
  <view class="message-container">
    <view class="tab-header">
      <view 
        class="tab-item" 
        :class="{ active: currentTab === 'system' }" 
        @click="switchTab('system')"
      >
        <text class="tab-txt">系统通知</text>
        <view class="badge" v-if="unreadCount.system">{{ unreadCount.system }}</view>
        <view class="line"></view>
      </view>
      
      <view 
        class="tab-item" 
        :class="{ active: currentTab === 'like' }" 
        @click="switchTab('like')"
      >
        <text class="tab-txt">赞与收藏</text>
        <view class="badge" v-if="unreadCount.like">{{ unreadCount.like }}</view>
        <view class="line"></view>
      </view>

      <view 
        class="tab-item" 
        :class="{ active: currentTab === 'comment' }" 
        @click="switchTab('comment')"
      >
        <text class="tab-txt">评论回复</text>
        <view class="badge" v-if="unreadCount.comment">{{ unreadCount.comment }}</view>
        <view class="line"></view>
      </view>
    </view>

    <scroll-view scroll-y class="message-list-floor">
      <EmptyState 
        v-if="currentList.length === 0" 
        message="这里空空如也，一封通知信都没有呢..." 
      />

      <view v-else class="card-list">
        <NotificationCard 
          v-for="item in currentList" 
          :key="item.id" 
          :item="item" 
        />
      </view>
    </scroll-view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue';
import EmptyState from '@/components/EmptyState.vue';
// 📌 手动引入新剥离的消息卡片组件
import NotificationCard from '@/components/NotificationCard.vue';

const currentTab = ref('system');

const unreadCount = ref({
  system: 1,
  like: 3,
  comment: 0
});

const mockNotifications = ref([
  {
    id: 'msg_1',
    type: 'system',
    senderName: '校园大本营团队',
    avatar: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100',
    time: '上午 10:24',
    actionText: '系统升级公告：本社区已成功完成前端重构，现在运行速度提升 50%！',
    quoteText: '请各位同学若遇到发帖异常，及时在反馈区向管理员沟通。'
  },
  {
    id: 'msg_2',
    type: 'system',
    senderName: '内容审核团队',
    avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=audit&backgroundColor=2f6bff',
    time: '今天 09:15',
    actionText: '您的投稿已通过审核，正式发布成功！',
    quoteText: '食堂三楼新开的麻辣香锅今天被围起来了？内幕消息来了...'
  },
  {
    id: 'msg_3',
    type: 'system',
    senderName: '内容审核团队',
    avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=audit&backgroundColor=2f6bff',
    time: '昨天 14:30',
    actionText: '您的投稿已被延迟审核，请耐心等待',
    quoteText: '捞一位今天下午在图书馆五楼西区自习的白衬衫男生'
  },
  {
    id: 'msg_4',
    type: 'like',
    senderName: '王小明',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100',
    time: '昨天 18:30',
    actionText: '点赞了你的校园生活分享动态 ❤️',
    quoteText: '快四级考试了，有没有一起去图书馆打卡刷题的搭子？'
  },
  {
    id: 'msg_3',
    type: 'like',
    senderName: '李华',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
    time: '前天 12:15',
    actionText: '收藏了你的动态 🌟',
    quoteText: '教务处通知：本周周五下午全校停电进行设备维护，请大家保存好电脑作业。'
  },
  {
    id: 'msg_4',
    type: 'comment',
    senderName: '张师姐',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
    time: '3天前',
    actionText: '在你的动态下回复了评论：',
    quoteText: '“这次的四级真题难度确实有点大，听力部分太快了，放宽心下次一定过！”'
  }
]);

const currentList = computed(() => {
  return mockNotifications.value.filter(item => item.type === currentTab.value);
});

const switchTab = (tabName) => {
  currentTab.value = tabName;
  unreadCount.value[tabName] = 0;
};
</script>

<style lang="scss" scoped>
.message-container {
  min-height: 100vh;
  background-color: #F7F8FA;
  display: flex;
  flex-direction: column;
}

.tab-header {
  display: flex;
  background-color: #ffffff;
  height: 90rpx;
  border-bottom: 1rpx solid #EAECEF;
  position: sticky;
  top: 0;
  z-index: 10;

  .tab-item {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;

    .tab-txt {
      font-size: 28rpx;
      color: #666666;
      transition: all 0.2s ease;
    }

    .badge {
      position: absolute;
      top: 14rpx;
      right: 24rpx;
      background-color: #FA5151;
      color: #ffffff;
      font-size: 20rpx;
      font-weight: bold;
      padding: 2rpx 10rpx;
      border-radius: 20rpx;
      line-height: 1.2;
    }

    .line {
      position: absolute;
      bottom: 0;
      width: 40rpx;
      height: 4rpx;
      background-color: transparent;
      border-radius: 2rpx;
    }

    &.active {
      .tab-txt {
        color: #2F6BFF;
        font-weight: bold;
      }
      .line {
        background-color: #2F6BFF;
      }
    }
  }
}

.message-list-floor {
  flex: 1;
  padding: 32rpx;
  box-sizing: border-box;
  width: 100%;
}
</style>