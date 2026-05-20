import { defineStore } from 'pinia';

export const useCommunityStore = defineStore('community', {
  state: () => ({
    currentCategory: '0',
    categories: [
      { id: '0', name: '全部', icon: 'list' },
      { id: '1', name: '校园心声', icon: 'paperplane' },
      { id: '2', name: '校园八卦', icon: 'tune' },
      { id: '3', name: '女生专区', icon: 'heart' },
      { id: '4', name: '男生专区', icon: 'color' },
      { id: '5', name: '小众冷知识', icon: 'info' },
      { id: '6', name: '二次元专区', icon: 'images' },
      { id: '7', name: '校园领导专区', icon: 'auth' }
    ],
    articles: [
      {
        id: 'art_101',
        title: '马上要考四级了，裸考过两次 420 分的怎么抢救？',
        summary: '之前裸考两次都卡在 420 分，简直绝望。今年六月份必须得过了，有没有突击成功的前辈分享一下每天背单词和练听力的具体计划表啊？求捞！\n\n本台记者现场发回报道：在本次激烈的角逐中，各路选手均展现出了极高的专业素养。赛后，同学们纷纷表示，这不仅是一场音乐的盛宴，更是校园文化百花齐放的缩影。感谢所有幕后工作人员的默默付出！',
        categoryId: '1',
        cover: '', 
        createTime: '10分钟前',
        views: 124,
        commentCount: 2, 
        likeCount: 32,
        isLiked: false,
        tags: ['备考吐槽', '求助'],
        user: { nickname: '这次一定过四级', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100' }
      },
      {
        id: 'art_102',
        title: '震惊！一食堂三楼那家排长队的麻辣香锅今天居然被围起来了？',
        summary: '今天中午兴高采烈准备去吃香锅，结果发现档口被围起来了。随便夹了几片肉结账要 45 块钱，大伙觉得这波是被物价制裁了，还是档口在重新装修啊？有内部消息的踢我一下。',
        categoryId: '2',
        cover: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500',
        createTime: '30分钟前',
        views: 320,
        commentCount: 2, 
        likeCount: 56,
        isLiked: false,
        tags: ['吃瓜前线'],
        user: { nickname: '大碗干饭魂', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100' }
      },
      {
        id: 'art_103',
        title: '【捞人】捞一位今天下午在图书馆五楼西区自习的白衬衫男生',
        summary: '今天下午 2点到 5点左右，坐在西区靠窗位置、穿白衬衫、戴黑色眼镜的男生。你认真刷题的样子真的好帅，走的时候看你手里拿了一本考公书。如果没女朋友的话，能留个联系方式认识一下吗？',
        categoryId: '3',
        cover: '',
        createTime: '1小时前',
        views: 450,
        commentCount: 2, 
        likeCount: 18,
        isLiked: false,
        tags: ['图书馆捞人', '心动'],
        user: { nickname: '草莓酱不加糖', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100' }
      },
      {
        id: 'art_104',
        title: '兄弟们，2K26 的 offline 模式 limitations 你们怎么看？',
        summary: '最近沉迷打 2K，感觉 offline 模式更新之后有些地方改动挺大的。火箭队新赛季阵容感觉能冲一冲！有没有喜欢火箭队或者平时经常联机打 2K 的兄弟，晚上开黑整几局？火箭总冠军！',
        categoryId: '4',
        cover: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=500',
        createTime: '2小时前',
        views: 180,
        commentCount: 2, 
        likeCount: 24,
        isLiked: false,
        tags: ['2K玩家', '火箭总冠军'],
        user: { nickname: '休斯顿火箭13号', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100' }
      },
      {
        id: 'art_105',
        title: '听辅导员暗示，今年学校的暑假放假时间好像要提前？',
        summary: '今天开班会导员随口提了一句说让我们抓紧复习，今年期末考试周可能会排得很紧凑。怀疑是为了错峰放假要提前，有其他学院收到具体的时间表风声了吗？回家的车票已经按捺不住了。',
        categoryId: '5',
        cover: '',
        createTime: '4小时前',
        views: 520,
        commentCount: 1, 
        likeCount: 42,
        isLiked: false,
        tags: ['放假情报'],
        user: { 
          nickname: '情报小能手', 
          avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=knowledge&backgroundColor=f5c518' 
        }
      },
      {
        id: 'art_106',
        title: '【出闲置】全套考公申论真题、高分笔记及全套动漫周边福袋',
        summary: '学长毕业断舍离！全套行测申论真题基本没涂改。另外附赠几套自己绝版的动漫周边手办福袋，西区宿舍可以自提，打包只要一杯奶茶钱，祝学弟学妹成功上岸！',
        categoryId: '6',
        cover: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=500',
        createTime: '5小时前',
        views: 140,
        commentCount: 1, 
        likeCount: 9,
        isLiked: false,
        tags: ['闲置回血', '二次元出物'],
        user: { nickname: '断舍离专业户', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100' }
      },
      {
        id: 'art_107',
        title: '关于做好 2026 年春季校园安全隐患排查工作的重要通知',
        summary: '为进一步深化平安校园建设，教务处及后勤管理处将于本周开展全校范围内的用电安全与网络设施大排查。请各班级、宿舍负责人切实做好自查工作，保障教学与生活环境稳定。',
        categoryId: '7',
        cover: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=500', 
        createTime: '昨天',
        views: 890,
        commentCount: 1, 
        likeCount: 110,
        isLiked: false,
        tags: ['官方通知', '平安校园'],
        user: { 
          nickname: '教务管理处', 
          avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=gov&backgroundColor=2f6bff' 
        }
      }
    ],

    comments: {
      'art_101': [
        {
          id: 'c1',
          nickname: '计算机一哥',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
          content: '现场极其震撼！高音部分直接把我唱跪了，实至名归的冠军！',
          time: '8分钟前',
          replies: [
            { id: 'r1', nickname: '电子信息打工人', replyTo: '计算机一哥', content: '确实，我在现场手掌都拍红了。', time: '5分钟前' },
            { id: 'r2', nickname: '校园记者小新闻', replyTo: '电子信息打工人', content: '哈哈，感谢支持，后续我们还会带来更多独家花絮。', time: '3分钟前' }
          ]
        },
        {
          id: 'c2',
          nickname: '脆皮大学生',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
          content: '学姐的高数思维导图简直是救命稻草！吹爆！',
          time: '2小时前',
          replies: []
        }
      ],
      'art_102': [
        {
          id: 'c3',
          nickname: '干饭不积极',
          avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
          content: '明天中午下课就去排队，谁也别跟我抢！',
          time: '半小时前',
          replies: []
        },
        {
          id: 'c4',
          nickname: '吃瓜不吐皮',
          avatar: 'https://images.unsplash.com/photo-1527983359383-4758693f760c?w=100',
          content: '听说一食堂经理今天去现场开会了，估计要被重罚，大伙最近去一食堂秤重注意看屏幕。',
          time: '10分钟前',
          replies: []
        }
      ],
      'art_103': [
        {
          id: 'c5',
          nickname: '西区五楼常驻民',
          avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100',
          content: '盲猜是法学院的那个学长，他天天在那个位置刷行测和申论，听说还没有女朋友，楼主快冲！',
          time: '40分钟前',
          replies: [
            { id: 'r3_1', nickname: '草莓酱不加糖', replyTo: '西区五楼常驻民', content: '真的吗！！明天我还去那蹲点，谢谢集美！', time: '30分钟前' }
          ]
        },
        {
          id: 'c6',
          nickname: '民法典继承人',
          avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100',
          content: '破案了，那是我室友。他人挺内向的，最近确实在疯狂背申论，你可以直接去坐他旁边写高数。',
          time: '15分钟前',
          replies: []
        }
      ],
      'art_104': [
        {
          id: 'c7',
          nickname: '丰田中心保洁阿姨',
          avatar: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?w=100',
          content: 'offline 模式今年吃相太难看了，不联网连基本的生涯技能点都没法自由刷。不过看到那句“火箭总冠军”，这赞我点了！',
          time: '1.5小时前',
          replies: [
            { id: 'r4_1', nickname: '休斯顿火箭13号', replyTo: '丰田中心保洁阿姨', content: '哈哈哈哈同道中人啊兄弟，今晚宿舍联机走起？', time: '1小时前' }
          ]
        },
        {
          id: 'c8',
          nickname: '哈登哈登呼叫哈登',
          avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100',
          content: '加我一个！新赛季杰伦格林数值调得挺顶的， offline 稍微修改下阵容，爽玩！',
          time: '45分钟前',
          replies: []
        }
      ],
      'art_105': [
        {
          id: 'c9',
          nickname: '教务处路人甲',
          avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100',
          content: '我们学院已经发教务日程草案了，确实比去年提前了一周，7月3号全部考完放假！',
          time: '3小时前',
          replies: [
            { id: 'r5_1', nickname: '情报小能手', replyTo: '教务处路人甲', content: '绝了！我现在就去把回家的车票抢了，芜湖！', time: '2小时前' }
          ]
        }
      ],
      'art_106': [
        {
          id: 'c10',
          nickname: '考公预备役',
          avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=c8',
          content: '学长，考公资料 and 笔记还在吗？下午我正好去西区二栋找人，可以顺便过去自提！',
          time: '4小时前',
          replies: [
            { id: 'r6_1', nickname: '断舍离专业户', replyTo: '考公预备役', content: '还在的，你私信我个联系方式，下午在西区二栋楼下等。', time: '30分钟前' }
          ]
        }
      ],
      'art_107': [
        {
          id: 'c11',
          nickname: '遵纪守法好青年',
          avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=c11',
          content: '收到，今晚就把宿舍里的违规大功率电器（热得快）收起来，坚决配合校方排查安全隐患！',
          time: '昨天',
          replies: [
            { id: 'r7_1', nickname: '宿舍宿管大妈', replyTo: '遵纪守法好青年', content: '小伙子觉悟很高，今晚阿姨第一个去查你们宿舍奖励一朵小红花。', time: '昨天' }
          ]
        }
      ]
    }
  }),

  getters: {
    filteredArticles: (state) => {
      if (state.currentCategory === '0') return state.articles;
      return state.articles.filter(item => item.categoryId === state.currentCategory);
    }
  },

  actions: {
    setCategory(id) {
      this.currentCategory = id;
    },
    incrementViews(id) {
      const article = this.articles.find(item => item.id === id);
      if (article) article.views++;
    },
    likeArticle(id) {
      const article = this.articles.find(item => item.id === id);
      if (article) {
        if (article.isLiked) {
          article.likeCount--;
          article.isLiked = false;
        } else {
          article.likeCount++;
          article.isLiked = true;
        }
      }
    },
    addComment(articleId, content) {
      if (!this.comments[articleId]) {
        this.comments[articleId] = [];
      }
      const newComment = {
        id: 'c_' + Date.now(),
        nickname: '冲浪热心同学',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100',
        content: content,
        time: '刚刚',
        replies: []
      };
      this.comments[articleId].unshift(newComment); 
      
      const article = this.articles.find(item => item.id === articleId);
      if (article) article.commentCount++;
    },

    
    addArticle(newArt) {
      const createdArt = {
        id: 'art_' + Date.now(),
        views: 0,
        commentCount: 0,
        likeCount: 0,
        isLiked: false,
        isMine: true, // 
        ...newArt
      };
      this.articles.unshift(createdArt);
    },

    // 🚀 核心新增：精准剔除指定 ID 的校园动态
    deleteArticle(articleId) {
      this.articles = this.articles.filter(item => item.id !== articleId);
      
      // 顺便清理该动态下残留的垃圾评论缓存，防止内存堆积
      if (this.comments[articleId]) {
        delete this.comments[articleId];
      }
      
      uni.showToast({
        title: '动态已成功删除',
        icon: 'success',
        duration: 2000
      });
    }
  }
});