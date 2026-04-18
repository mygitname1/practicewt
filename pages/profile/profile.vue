<template>
    <view class="profile-container">
        <!-- 用户信息区域 -->
        <view class="user-section">
            <view class="user-header">
                <view class="avatar-container" @click="changeAvatar">
                    <view class="avatar">
                        <text class="avatar-text">{{userInfo.username.charAt(0)}}</text>
                    </view>
                    <view class="camera-icon">📷</view>
                </view>
                
                <view class="user-info">
                    <view class="username">{{userInfo.username}}</view>
                    <view class="user-id">ID: {{userInfo.userId}}</view>
                    <view class="user-level">
                        <text class="level-text">Lv.{{userLevel}}</text>
                        <view class="level-progress">
                            <view class="level-bar">
                                <view class="level-fill" :style="{width: levelProgress + '%'}"></view>
                            </view>
                            <text class="level-percent">{{levelProgress}}%</text>
                        </view>
                    </view>
                </view>
            </view>
            
            <!-- 成就统计 -->
            <view class="achievement-stats">
                <view class="stat-item">
                    <view class="stat-number">{{stats.totalDays}}</view>
                    <view class="stat-label">学习天数</view>
                </view>
                <view class="stat-item">
                    <view class="stat-number">{{stats.totalWords}}</view>
                    <view class="stat-label">练习汉字</view>
                </view>
                <view class="stat-item">
                    <view class="stat-number">{{stats.achievements}}</view>
                    <view class="stat-label">获得成就</view>
                </view>
            </view>
        </view>
        
        <!-- 功能菜单 -->
        <view class="menu-section">
            <!-- 学习相关 -->
            <view class="menu-group">
                <view class="group-title">学习管理</view>
                <view class="menu-list">
                    <view 
                        class="menu-item" 
                        v-for="(item, index) in studyMenus" 
                        :key="index"
                        @click="handleMenuClick(item)"
                    >
                        <view class="menu-icon" :style="{background: item.color}">
                            <text>{{item.icon}}</text>
                        </view>
                        <view class="menu-content">
                            <view class="menu-title">{{item.title}}</view>
                            <view class="menu-desc">{{item.desc}}</view>
                        </view>
                        <view class="menu-arrow">›</view>
                    </view>
                </view>
            </view>
            
            <!-- 设置相关 -->
            <view class="menu-group">
                <view class="group-title">设置</view>
                <view class="menu-list">
                    <view 
                        class="menu-item" 
                        v-for="(item, index) in settingMenus" 
                        :key="index"
                        @click="handleMenuClick(item)"
                    >
                        <view class="menu-icon" :style="{background: item.color}">
                            <text>{{item.icon}}</text>
                        </view>
                        <view class="menu-content">
                            <view class="menu-title">{{item.title}}</view>
                            <view class="menu-desc">{{item.desc}}</view>
                        </view>
                        <view class="menu-arrow">›</view>
                        <switch 
                            v-if="item.type === 'switch'" 
                            :checked="item.checked" 
                            @change="toggleSwitch(item)"
                            color="#4CAF50"
                        />
                    </view>
                </view>
            </view>
            
            <!-- 其他功能 -->
            <view class="menu-group">
                <view class="group-title">其他</view>
                <view class="menu-list">
                    <view 
                        class="menu-item" 
                        v-for="(item, index) in otherMenus" 
                        :key="index"
                        @click="handleMenuClick(item)"
                    >
                        <view class="menu-icon" :style="{background: item.color}">
                            <text>{{item.icon}}</text>
                        </view>
                        <view class="menu-content">
                            <view class="menu-title">{{item.title}}</view>
                            <view class="menu-desc">{{item.desc}}</view>
                        </view>
                        <view class="menu-arrow">›</view>
                    </view>
                </view>
            </view>
        </view>
        
        <!-- 退出登录按钮 -->
        <view class="logout-section" v-if="!userInfo.isGuest">
            <button class="logout-btn" @click="logout">退出登录</button>
        </view>
        
        <!-- 版本信息 -->
        <view class="version-info">
            <text class="version-text">儿童练字宝 v1.0.0</text>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            userInfo: {
                username: '小明',
                userId: '123456',
                isGuest: false
            },
            userLevel: 3,
            levelProgress: 65,
            
            stats: {
                totalDays: 15,
                totalWords: 156,
                achievements: 8
            },
            
            studyMenus: [
                {
                    title: '我的作品',
                    desc: '查看练字作品集',
                    icon: '📝',
                    color: '#4CAF50',
                    action: 'myWorks'
                },
                {
                    title: '错字本',
                    desc: '复习练习错误',
                    icon: '📖',
                    color: '#FF9800',
                    action: 'errorBook'
                },
                {
                    title: '学习计划',
                    desc: '制定练字计划',
                    icon: '📅',
                    color: '#2196F3',
                    action: 'studyPlan'
                },
                {
                    title: '成就中心',
                    desc: '查看获得成就',
                    icon: '🏆',
                    color: '#9C27B0',
                    action: 'achievements'
                }
            ],
            
            settingMenus: [
                {
                    title: '学习提醒',
                    desc: '设置练字提醒时间',
                    icon: '⏰',
                    color: '#FF5722',
                    action: 'reminder',
                    type: 'switch',
                    checked: true
                },
                {
                    title: '字体设置',
                    desc: '选择练习字体',
                    icon: '字',
                    color: '#795548',
                    action: 'fontSetting'
                },
                {
                    title: '难度设置',
                    desc: '调整练字难度',
                    icon: '⚙️',
                    color: '#607D8B',
                    action: 'difficulty'
                },
                {
                    title: '家长监督',
                    desc: '设置家长监督模式',
                    icon: '👨‍👩‍👧‍👦',
                    color: '#E91E63',
                    action: 'parentControl'
                }
            ],
            
            otherMenus: [
                {
                    title: '帮助中心',
                    desc: '使用帮助和常见问题',
                    icon: '❓',
                    color: '#00BCD4',
                    action: 'help'
                },
                {
                    title: '意见反馈',
                    desc: '向我们提出建议',
                    icon: '💬',
                    color: '#8BC34A',
                    action: 'feedback'
                },
                {
                    title: '关于我们',
                    desc: '了解应用信息',
                    icon: 'ℹ️',
                    color: '#FFC107',
                    action: 'about'
                },
                {
                    title: '隐私政策',
                    desc: '查看隐私保护政策',
                    icon: '🔒',
                    color: '#9E9E9E',
                    action: 'privacy'
                }
            ]
        }
    },
    
    onLoad() {
        this.loadUserData()
    },
    
    onShow() {
        this.refreshUserData()
    },
    
    methods: {
        loadUserData() {
            // 从本地存储加载用户信息
            const userInfo = uni.getStorageSync('userInfo')
            if (userInfo) {
                this.userInfo = userInfo
            }
            
            // 加载用户统计数据
            const statsData = uni.getStorageSync('userStats')
            if (statsData) {
                this.stats = statsData
            }
            
            // 加载用户设置
            const settings = uni.getStorageSync('userSettings') || {}
            this.settingMenus.forEach(menu => {
                if (menu.type === 'switch' && settings[menu.action] !== undefined) {
                    menu.checked = settings[menu.action]
                }
            })
        },
        
        refreshUserData() {
            this.loadUserData()
        },
        
        changeAvatar() {
            uni.showActionSheet({
                itemList: ['拍照', '从相册选择'],
                success: (res) => {
                    if (res.tapIndex === 0) {
                        // 拍照
                        this.takePhoto()
                    } else if (res.tapIndex === 1) {
                        // 选择相册
                        this.chooseImage()
                    }
                }
            })
        },
        
        takePhoto() {
            uni.chooseImage({
                count: 1,
                sourceType: ['camera'],
                success: (res) => {
                    // 处理拍照结果
                    uni.showToast({
                        title: '头像上传功能开发中',
                        icon: 'none'
                    })
                }
            })
        },
        
        chooseImage() {
            uni.chooseImage({
                count: 1,
                sourceType: ['album'],
                success: (res) => {
                    // 处理选择图片结果
                    uni.showToast({
                        title: '头像上传功能开发中',
                        icon: 'none'
                    })
                }
            })
        },
        
        handleMenuClick(item) {
            switch(item.action) {
                case 'myWorks':
                    uni.showToast({title: '我的作品页面开发中', icon: 'none'})
                    break
                case 'errorBook':
                    uni.navigateTo({
                        url: '/pages/practice/practice?type=error'
                    })
                    break
                case 'studyPlan':
                    uni.showToast({title: '学习计划页面开发中', icon: 'none'})
                    break
                case 'achievements':
                    uni.showToast({title: '成就中心页面开发中', icon: 'none'})
                    break
                case 'reminder':
                    if (item.type !== 'switch') {
                        uni.showToast({title: '学习提醒设置页面开发中', icon: 'none'})
                    }
                    break
                case 'fontSetting':
                    this.showFontSetting()
                    break
                case 'difficulty':
                    this.showDifficultySetting()
                    break
                case 'parentControl':
                    uni.showToast({title: '家长监督功能开发中', icon: 'none'})
                    break
                case 'help':
                    this.showHelp()
                    break
                case 'feedback':
                    this.showFeedback()
                    break
                case 'about':
                    this.showAbout()
                    break
                case 'privacy':
                    this.showPrivacy()
                    break
            }
        },
        
        toggleSwitch(item) {
            item.checked = !item.checked
            
            // 保存设置到本地存储
            const settings = uni.getStorageSync('userSettings') || {}
            settings[item.action] = item.checked
            uni.setStorageSync('userSettings', settings)
            
            uni.showToast({
                title: item.checked ? '已开启' : '已关闭',
                icon: 'success'
            })
        },
        
        showFontSetting() {
            const fonts = ['楷体', '宋体', '隶书', '行书']
            uni.showActionSheet({
                itemList: fonts,
                success: (res) => {
                    const selectedFont = fonts[res.tapIndex]
                    uni.setStorageSync('selectedFont', selectedFont)
                    uni.showToast({
                        title: `已选择${selectedFont}`,
                        icon: 'success'
                    })
                }
            })
        },
        
        showDifficultySetting() {
            const difficulties = ['简单', '中等', '困难']
            uni.showActionSheet({
                itemList: difficulties,
                success: (res) => {
                    const selectedDifficulty = difficulties[res.tapIndex]
                    uni.setStorageSync('difficulty', selectedDifficulty)
                    uni.showToast({
                        title: `已设置为${selectedDifficulty}`,
                        icon: 'success'
                    })
                }
            })
        },
        
        showHelp() {
            uni.showModal({
                title: '帮助中心',
                content: '1. 选择练字模式开始练习\n2. 跟随提示完成书写\n3. 查看评分和建议\n4. 坚持每日练习',
                showCancel: false
            })
        },
        
        showFeedback() {
            uni.showModal({
                title: '意见反馈',
                content: '请通过以下方式联系我们：\n邮箱：feedback@calligraphy.com\n电话：400-123-4567',
                showCancel: false
            })
        },
        
        showAbout() {
            uni.showModal({
                title: '关于儿童练字宝',
                content: '儿童练字宝是专为3-12岁儿童设计的趣味练字应用。\n\n版本：v1.0.0\n开发者：练字宝团队',
                showCancel: false
            })
        },
        
        showPrivacy() {
            uni.showModal({
                title: '隐私政策',
                content: '我们重视您的隐私保护，详细政策请访问官网查看。',
                showCancel: false
            })
        },
        
        logout() {
            uni.showModal({
                title: '确认退出',
                content: '确定要退出登录吗？',
                success: (res) => {
                    if (res.confirm) {
                        // 清除登录状态
                        uni.removeStorageSync('isLoggedIn')
                        uni.removeStorageSync('userInfo')
                        
                        uni.showToast({
                            title: '已退出登录',
                            icon: 'success'
                        })
                        
                        // 返回登录页
                        setTimeout(() => {
                            uni.reLaunch({
                                url: '/pages/login/login'
                            })
                        }, 1000)
                    }
                }
            })
        }
    }
}
</script>

<style scoped>
.profile-container {
    min-height: 100vh;
    background: #f8f8f8;
    padding-bottom: 40rpx;
}

.user-section {
    background: linear-gradient(135deg, #4CAF50, #81C784);
    padding: 40rpx 30rpx;
    border-radius: 0 0 40rpx 40rpx;
}

.user-header {
    display: flex;
    align-items: center;
    margin-bottom: 40rpx;
}

.avatar-container {
    position: relative;
    margin-right: 30rpx;
}

.avatar {
    width: 120rpx;
    height: 120rpx;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.9);
    display: flex;
    justify-content: center;
    align-items: center;
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
}

.avatar-text {
    font-size: 48rpx;
    font-weight: bold;
    color: #4CAF50;
}

.camera-icon {
    position: absolute;
    bottom: 0;
    right: 0;
    width: 40rpx;
    height: 40rpx;
    background: white;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 20rpx;
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
}

.user-info {
    flex: 1;
}

.username {
    font-size: 40rpx;
    font-weight: bold;
    color: white;
    margin-bottom: 10rpx;
}

.user-id {
    font-size: 26rpx;
    color: rgba(255, 255, 255, 0.8);
    margin-bottom: 20rpx;
}

.user-level {
    display: flex;
    align-items: center;
    gap: 20rpx;
}

.level-text {
    font-size: 28rpx;
    color: white;
    background: rgba(255, 255, 255, 0.2);
    padding: 8rpx 16rpx;
    border-radius: 20rpx;
    min-width: 80rpx;
    text-align: center;
}

.level-progress {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 15rpx;
}

.level-bar {
    flex: 1;
    height: 8rpx;
    background: rgba(255, 255, 255, 0.3);
    border-radius: 4rpx;
    overflow: hidden;
}

.level-fill {
    height: 100%;
    background: white;
    transition: width 0.3s ease;
}

.level-percent {
    font-size: 24rpx;
    color: rgba(255, 255, 255, 0.8);
    min-width: 60rpx;
}

.achievement-stats {
    background: rgba(255, 255, 255, 0.15);
    border-radius: 25rpx;
    padding: 30rpx;
    display: flex;
    justify-content: space-around;
    backdrop-filter: blur(10rpx);
}

.stat-item {
    text-align: center;
}

.stat-number {
    font-size: 40rpx;
    font-weight: bold;
    color: white;
    margin-bottom: 10rpx;
}

.stat-label {
    font-size: 24rpx;
    color: rgba(255, 255, 255, 0.8);
}

.menu-section {
    padding: 30rpx;
}

.menu-group {
    margin-bottom: 40rpx;
}

.group-title {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 20rpx;
    padding-left: 10rpx;
}

.menu-list {
    background: white;
    border-radius: 25rpx;
    overflow: hidden;
    box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.1);
}

.menu-item {
    display: flex;
    align-items: center;
    padding: 30rpx;
    border-bottom: 2rpx solid #f5f5f5;
    transition: all 0.3s ease;
}

.menu-item:last-child {
    border-bottom: none;
}

.menu-item:active {
    background: #f8f8f8;
}

.menu-icon {
    width: 60rpx;
    height: 60rpx;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 28rpx;
    margin-right: 30rpx;
}

.menu-content {
    flex: 1;
}

.menu-title {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 8rpx;
}

.menu-desc {
    font-size: 26rpx;
    color: #666;
}

.menu-arrow {
    font-size: 40rpx;
    color: #ccc;
    margin-left: 20rpx;
}

.logout-section {
    padding: 30rpx;
}

.logout-btn {
    width: 100%;
    height: 88rpx;
    background: #F44336;
    color: white;
    border: none;
    border-radius: 44rpx;
    font-size: 32rpx;
    font-weight: bold;
    display: flex;
    justify-content: center;
    align-items: center;
    box-shadow: 0 4rpx 16rpx rgba(244, 67, 54, 0.3);
    transition: all 0.3s ease;
}

.logout-btn:active {
    transform: translateY(2rpx);
    box-shadow: 0 2rpx 8rpx rgba(244, 67, 54, 0.3);
}

.version-info {
    text-align: center;
    padding: 20rpx;
}

.version-text {
    font-size: 24rpx;
    color: #999;
}
</style>