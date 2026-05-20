<template>
  <view class="publish-container">
    <view class="input-card">
      <input 
        type="text" 
        class="title-input" 
        placeholder="加个吸睛的标题吧..." 
        v-model="form.title" 
      />
      <textarea 
        class="content-input" 
        placeholder="分享你身边的校园新鲜事、吐槽或求助..." 
        v-model="form.summary"
        maxlength="500"
      ></textarea>

      <view class="image-upload-section">
        <view class="image-grid">
          <view class="image-item" v-for="(img, index) in selectedImages" :key="index">
            <image :src="img" mode="aspectFill" @click="previewImage(index)"></image>
            <view class="delete-icon" @click.stop="removeImage(index)">
              <uni-icons type="closeempty" size="12" color="#ffffff"></uni-icons>
            </view>
          </view>

          <view class="upload-btn" v-if="selectedImages.length < 3" @click="chooseImage">
            <uni-icons type="plusempty" size="28" color="#999999"></uni-icons>
            <text class="upload-txt">{{ selectedImages.length }}/3</text>
          </view>
        </view>
      </view>
    </view>

    <view class="config-list">
      <view class="config-item">
        <text class="label">选择专区</text>
        <picker mode="selector" :range="categoryNames" @change="onCategoryChange">
          <view class="picker-val">
            {{ selectedCategoryName || '点击选择 >' }}
          </view>
        </picker>
      </view>

      <view class="config-item">
        <text class="label">匿名发布</text>
        <switch :checked="form.isAnonymous" color="#2F6BFF" @change="onAnonymousChange" />
      </view>
    </view>

    <button 
      class="submit-btn" 
      :disabled="!form.title.trim() || !form.summary.trim() || !form.categoryId" 
      @tap="handlePublish"
    >
      发布新鲜事
    </button>
  </view>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import { useCommunityStore } from '@/store/community';

const store = useCommunityStore();

const DRAFT_KEY = 'publish_draft';

const form = ref({
  title: '',
  summary: '',
  categoryId: '',
  isAnonymous: false
});

const selectedImages = ref([]);

const categoryNames = computed(() => store.categories.map(c => c.name));
const selectedCategoryName = ref('');

const hasDraft = ref(false);

onMounted(() => {
  loadDraft();
});

onLoad(() => {
  loadDraft();
});

const loadDraft = () => {
  const draft = uni.getStorageSync(DRAFT_KEY);
  if (draft && draft.title) {
    hasDraft.value = true;
    uni.showModal({
      title: '发现草稿',
      content: '是否恢复上次未发布的内容？',
      confirmColor: '#2F6BFF',
      success: (res) => {
        if (res.confirm) {
          form.value = draft.form;
          selectedImages.value = draft.images || [];
          if (draft.categoryName) {
            selectedCategoryName.value = draft.categoryName;
          }
        } else {
          clearDraft();
        }
      }
    });
  }
};

const saveDraft = () => {
  if (form.value.title || form.value.summary) {
    const draftData = {
      form: form.value,
      images: selectedImages.value,
      categoryName: selectedCategoryName.value,
      saveTime: Date.now()
    };
    uni.setStorageSync(DRAFT_KEY, draftData);
  }
};

const clearDraft = () => {
  uni.removeStorageSync(DRAFT_KEY);
  hasDraft.value = false;
};

watch(() => form.value, () => {
  saveDraft();
}, { deep: true });

watch(() => selectedImages.value, () => {
  saveDraft();
}, { deep: true });

// 切换分类
const onCategoryChange = (e) => {
  const index = e.detail.value;
  const targetCategory = store.categories[index];
  selectedCategoryName.value = targetCategory.name;
  form.value.categoryId = targetCategory.id;
};

// 切换匿名
const onAnonymousChange = (e) => {
  form.value.isAnonymous = e.detail.value;
};

// 📸 触发系统相册/相机选择图片
const chooseImage = () => {
  uni.chooseImage({
    count: 3 - selectedImages.value.length, // 保证总数不超过3张
    sizeType: ['compressed'], // 支持压缩，符合笔试前端优化规范
    sourceType: ['album', 'camera'],
    success: (res) => {
      selectedImages.value = [...selectedImages.value, ...res.tempFilePaths];
    }
  });
};

// 🔍 点击放大全屏预览选中的图片
const previewImage = (index) => {
  uni.previewImage({
    current: index,
    urls: selectedImages.value
  });
};

// ❌ 移除单张选错的图
const removeImage = (index) => {
  selectedImages.value.splice(index, 1);
};

// 执行发布核心逻辑
const handlePublish = () => {
  // 💡 优化：如果有上传图，首图用上传的图；没有就给默认配图
  const finalCover = selectedImages.value.length > 0 
    ? selectedImages.value[0] 
    : 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&auto=format&fit=crop&q=60';

  // 💡 优化：如果选择匿名发布，用户昵称和头像要自动隐藏替换
  const finalUser = form.value.isAnonymous 
    ? { nickname: '匿名同学', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100' }
    : { nickname: '我（测试用户）', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100' };

  const newArticle = {
    id: 'art_' + Date.now(),
    title: form.value.title,
    summary: form.value.summary,
    categoryId: form.value.categoryId,
    isAnonymous: form.value.isAnonymous,
    cover: finalCover, 
    createTime: '刚刚',
    views: 1,
    commentCount: 0,
    tags: [selectedCategoryName.value],
    user: finalUser
  };

  // 往 Pinia 数组最前头插这条数据
  store.articles.unshift(newArticle);

  clearDraft();

  uni.showToast({
    title: '发布成功！',
    icon: 'success'
  });

  // 顺滑返回首页
  setTimeout(() => {
    uni.navigateBack();
  }, 1000);
};
</script>

<style lang="scss" scoped>
.publish-container {
  min-height: 100vh;
  background-color: #F7F8FA;
  padding: 30rpx;
  box-sizing: border-box;
}

.input-card {
  background: #ffffff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 30rpx;

  .title-input {
    font-size: 32rpx;
    font-weight: bold;
    border-bottom: 1rpx solid #F1F2F5;
    padding-bottom: 20rpx;
    margin-bottom: 20rpx;
    width: 100%;
  }

  .content-input {
    font-size: 28rpx;
    width: 100%;
    height: 240rpx;
    line-height: 1.6;
  }

  /* 📸 图片九宫格样式区 */
  .image-upload-section {
    margin-top: 20rpx;

    .image-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 20rpx;

      .image-item {
        position: relative;
        width: 160rpx;
        height: 160rpx;

        image {
          width: 160rpx;
          height: 160rpx;
          border-radius: 12rpx;
        }

        .delete-icon {
          position: absolute;
          top: -10rpx;
          right: -10rpx;
          background: rgba(0, 0, 0, 0.6);
          width: 36rpx;
          height: 36rpx;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10;
        }
      }

      .upload-btn {
        width: 160rpx;
        height: 160rpx;
        background-color: #F7F8FA;
        border-radius: 12rpx;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;

        .upload-txt {
          font-size: 20rpx;
          color: #999999;
          margin-top: 6rpx;
        }
      }
    }
  }
}

.config-list {
  background: #ffffff;
  border-radius: 16rpx;
  padding: 0 30rpx;
  margin-bottom: 60rpx;

  .config-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 100rpx;
    border-bottom: 1rpx solid #F1F2F5;

    &:last-child {
      border-bottom: none;
    }

    .label {
      font-size: 28rpx;
      color: #111111;
    }

    .picker-val {
      font-size: 28rpx;
      color: #666666;
    }
  }
}

.submit-btn {
  background: #2F6BFF;
  color: #ffffff;
  font-size: 30rpx;
  font-weight: bold;
  height: 88rpx;
  line-height: 88rpx;
  border-radius: 44rpx;
  margin-top: 40rpx;
  
  &::after { border: none; }

  &[disabled] {
    background: #CDD4E4;
    color: #ffffff;
  }
}
</style>