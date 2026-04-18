<template>
    <view class="home-container">
        <!-- 顶部用户信息区域 -->
        <view class="header-section">
            <view class="user-info">
                <view class="avatar-container">
                    <view class="avatar">
                        <text class="avatar-text">{{userInfo.username.charAt(0)}}</text>
                    </view>
                    <view class="user-details">
                        <view class="username">{{userInfo.username}}</view>
                        <view class="user-level">练字小达人 Lv.{{userLevel}}</view>
                    </view>
                </view>
                <view class="sign-in-btn" @click="dailySignIn">
                    <text class="sign-text">{{signInText}}</text>
                </view>
            </view>
            
            <!-- 学习统计卡片 -->
            <view class="stats-card">
                <view class="stat-item">
                    <view class="stat-number">{{todayPracticeTime}}</view>
                    <view class="stat-label">今日练字(分钟)</view>
                </view>
                <view class="stat-divider"></view>
                <view class="stat-item">
                    <view class="stat-number">{{totalWords}}</view>
                    <view class="stat-label">累计汉字</view>
                </view>
                <view class="stat-divider"></view>
                <view class="stat-item">
                    <view class="stat-number">{{currentStreak}}</view>
                    <view class="stat-label">连续天数</view>
                </view>
            </view>
        </view>
        
        <!-- 主要功能区域 -->
        <view class="main-content">
            <!-- 每日推荐 -->
            <view class="section">
                <view class="section-header">
                    <view class="section-title">今日推荐</view>
                    <view class="section-more" @click="viewMore('recommend')">更多</view>
                </view>
                
                <view class="recommend-card" @click="startDailyPractice">
                    <view class="recommend-content">
                        <view class="recommend-title">{{dailyRecommend.title}}</view>
                        <view class="recommend-desc">{{dailyRecommend.desc}}</view>
                        <view class="recommend-progress">
                            <view class="progress-text">完成度: {{dailyRecommend.progress}}%</view>
                            <view class="progress-bar">
                                <view class="progress-fill" :style="{width: dailyRecommend.progress + '%'}"></view>
                            </view>
                        </view>
                    </view>
                    <view class="recommend-image">
                        <text class="practice-char">{{dailyRecommend.character}}</text>
                    </view>
                </view>
            </view>
            
            <!-- 功能模块 -->
            <view class="section">
                <view class="section-header">
                    <view class="section-title">练字模块</view>
                </view>
                
                <view class="function-grid">
                    <view 
                        class="function-item" 
                        v-for="(item, index) in functionModules" 
                        :key="index"
                        @click="navigateToFunction(item)"
                    >
                        <view class="function-icon" :style="{background: item.color}">
                            <text class="icon-text">{{item.icon}}</text>
                        </view>
                        <view class="function-name">{{item.name}}</view>
                        <view class="function-desc">{{item.desc}}</view>
                    </view>
                </view>
            </view>
            
            <!-- 学习报告 -->
            <view class="section">
                <view class="section-header">
                    <view class="section-title">学习报告</view>
                    <view class="section-more" @click="viewMore('report')">查看详情</view>
                </view>
                
                <view class="report-card">
                    <view class="report-item">
                        <view class="report-icon week">周</view>
                        <view class="report-content">
                            <view class="report-title">本周表现</view>
                            <view class="report-value">练字{{weeklyStats.days}}天，共{{weeklyStats.time}}分钟</view>
                        </view>
                    </view>
                    
                    <view class="report-item">
                        <view class="report-icon month">月</view>
                        <view class="report-content">
                            <view class="report-title">本月目标</view>
                            <view class="report-value">完成度{{monthlyProgress}}%</view>
                        </view>
                    </view>
                </view>
            </view>
            
            <!-- 成就展示 -->
            <view class="section">
                <view class="section-header">
                    <view class="section-title">最新成就</view>
                    <view class="section-more" @click="viewMore('achievement')">全部成就</view>
                </view>
                
                <scroll-view class="achievement-scroll" scroll-x>
                    <view class="achievement-list">
                        <view 
                            class="achievement-item" 
                            v-for="(achievement, index) in recentAchievements" 
                            :key="index"
                            :class="{unlocked: achievement.unlocked}"
                        >
                            <view class="achievement-icon">
                                <text>{{achievement.icon}}</text>
                            </view>
                            <view class="achievement-name">{{achievement.name}}</view>
                        </view>
                    </view>
                </scroll-view>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            userInfo: {
                username: '小明',
                userId: ''
            },
            userLevel: 3,
            signInText: '签到',
            todayPracticeTime: 25,
            totalWords: 156,
            currentStreak: 7,
            
            dailyRecommend: {
                title: '基础笔画练习',
                desc: '横、竖、撇、捺基础笔画',
                progress: 60,
                character: '字'
            },
            
            functionModules: [
                {
                    name: '基础笔画',
                    desc: '学习基本笔画',
                    icon: '一',
                    color: '#4CAF50',
                    route: '/pages/practice/practice?type=stroke'
                },
                {
                    name: '汉字练习',
                    desc: '常用汉字书写',
                    icon: '字',
                    color: '#2196F3',
                    route: '/pages/practice/practice?type=character'
                },
                {
                    name: '词语练习',
                    desc: '词语组合练习',
                    icon: '词',
                    color: '#FF9800',
                    route: '/pages/practice/practice?type=word'
                },
                {
                    name: '诗词练习',
                    desc: '古诗词临摹',
                    icon: '诗',
                    color: '#9C27B0',
                    route: '/pages/practice/practice?type=poem'
                },
                {
                    name: '自由练习',
                    desc: '自由书写模式',
                    icon: '练',
                    color: '#F44336',
                    route: '/pages/practice/practice?type=free'
                },
                {
                    name: '错字本',
                    desc: '练习错误汉字',
                    icon: '错',
                    color: '#795548',
                    route: '/pages/practice/practice?type=error'
                }
            ],
            
            weeklyStats: {
                days: 5,
                time: 180
            },
            monthlyProgress: 75,
            
            recentAchievements: [
                {name: '初来乍到', icon: '🎯', unlocked: true},
                {name: '勤奋练习', icon: '💪', unlocked: true},
                {name: '一周坚持', icon: '🏆', unlocked: true},
                {name: '书法新手', icon: '✍️', unlocked: false},
                {name: '练字达人', icon: '👑', unlocked: false}
            ]
        }
    },
    
    onLoad() {
        this.loadUserInfo()
        this.loadTodayData()
    },
    
    onShow() {
        this.refreshData()
    },
    
    methods: {
        loadUserInfo() {
            const userInfo = uni.getStorageSync('userInfo')
            if (userInfo) {
                this.userInfo = userInfo
            }
            
            // 检查今日签到状态
            const todaySignIn = uni.getStorageSync('todaySignIn')
            const today = new Date().toDateString()
            if (todaySignIn === today) {
                this.signInText = '已签到'
            }
        },
        
        loadTodayData() {
            // 从本地存储加载今日数据
            const todayData = uni.getStorageSync('todayPracticeData') || {}
            this.todayPracticeTime = todayData.practiceTime || 0
            
            // 加载累计数据
            const totalData = uni.getStorageSync('totalPracticeData') || {}
            this.totalWords = totalData.totalWords || 0
            this.currentStreak = totalData.currentStreak || 0
        },
        
        refreshData() {
            // 刷新页面数据
            this.loadTodayData()
        },
        
        dailySignIn() {
            if (this.signInText === '已签到') {
                uni.showToast({
                    title: '今日已签到',
                    icon: 'none'
                })
                return
            }
            
            // 执行签到
            const today = new Date().toDateString()
            uni.setStorageSync('todaySignIn', today)
            this.signInText = '已签到'
            
            uni.showToast({
                title: '签到成功，获得10积分',
                icon: 'success'
            })
        },
        
        startDailyPractice() {
            uni.navigateTo({
                url: '/pages/practice/practice?type=daily'
            })
        },
        
        navigateToFunction(item) {
            uni.navigateTo({
                url: item.route
            })
        },
        
        viewMore(type) {
            switch(type) {
                case 'recommend':
                    uni.showToast({title: '推荐页面开发中', icon: 'none'})
                    break
                case 'report':
                    uni.navigateTo({
                        url: '/pages/progress/progress'
                    })
                    break
                case 'achievement':
                    uni.showToast({title: '成就页面开发中', icon: 'none'})
                    break
            }
        }
    }
}
</script>

<style scoped>
.home-container {
    min-height: 100vh;
    background: #f8f8f8;
}

.header-section {
    background: linear-gradient(135deg, #4CAF50, #81C784);
    padding: 20rpx 30rpx 40rpx;
    border-radius: 0 0 40rpx 40rpx;
}

.user-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30rpx;
}

.avatar-container {
    display: flex;
    align-items: center;
}

.avatar {
    width: 80rpx;
    height: 80rpx;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.9);
    display: flex;
    justify-content: center;
    align-items: center;
    margin-right: 20rpx;
}

.avatar-text {
    font-size: 36rpx;
    font-weight: bold;
    color: #4CAF50;
}

.user-details {
    display: flex;
    flex-direction: column;
}

.username {
    font-size: 36rpx;
    font-weight: bold;
    color: white;
    margin-bottom: 5rpx;
}

.user-level {
    font-size: 26rpx;
    color: rgba(255, 255, 255, 0.8);
}

.sign-in-btn {
    padding: 15rpx 30rpx;
    background: rgba(255, 255, 255, 0.2);
    border-radius: 30rpx;
    border: 2rpx solid rgba(255, 255, 255, 0.3);
}

.sign-text {
    color: white;
    font-size: 28rpx;
}

.stats-card {
    background: rgba(255, 255, 255, 0.15);
    border-radius: 25rpx;
    padding: 30rpx;
    display: flex;
    justify-content: space-around;
    align-items: center;
    backdrop-filter: blur(10rpx);
}

.stat-item {
    text-align: center;
}

.stat-number {
    font-size: 48rpx;
    font-weight: bold;
    color: white;
    margin-bottom: 10rpx;
}

.stat-label {
    font-size: 24rpx;
    color: rgba(255, 255, 255, 0.8);
}

.stat-divider {
    width: 2rpx;
    height: 60rpx;
    background: rgba(255, 255, 255, 0.3);
}

.main-content {
    padding: 30rpx;
}

.section {
    margin-bottom: 40rpx;
}

.section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20rpx;
}

.section-title {
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
}

.section-more {
    font-size: 28rpx;
    color: #4CAF50;
}

.recommend-card {
    background: white;
    border-radius: 25rpx;
    padding: 30rpx;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.1);
}

.recommend-content {
    flex: 1;
}

.recommend-title {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 15rpx;
}

.recommend-desc {
    font-size: 28rpx;
    color: #666;
    margin-bottom: 20rpx;
}

.recommend-progress {
    display: flex;
    flex-direction: column;
    gap: 10rpx;
}

.progress-text {
    font-size: 24rpx;
    color: #999;
}

.progress-bar {
    width: 200rpx;
    height: 8rpx;
    background: #f0f0f0;
    border-radius: 4rpx;
    overflow: hidden;
}

.progress-fill {
    height: 100%;
    background: #4CAF50;
    transition: width 0.3s ease;
}

.recommend-image {
    width: 100rpx;
    height: 100rpx;
    background: #f0f8f0;
    border-radius: 20rpx;
    display: flex;
    justify-content: center;
    align-items: center;
}

.practice-char {
    font-size: 60rpx;
    font-weight: bold;
    color: #4CAF50;
}

.function-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20rpx;
}

.function-item {
    background: white;
    border-radius: 20rpx;
    padding: 30rpx 20rpx;
    text-align: center;
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
}

.function-item:active {
    transform: scale(0.95);
}

.function-icon {
    width: 80rpx;
    height: 80rpx;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 0 auto 15rpx;
}

.icon-text {
    color: white;
    font-size: 40rpx;
    font-weight: bold;
}

.function-name {
    font-size: 28rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 8rpx;
}

.function-desc {
    font-size: 24rpx;
    color: #999;
}

.report-card {
    background: white;
    border-radius: 25rpx;
    padding: 30rpx;
    box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.1);
}

.report-item {
    display: flex;
    align-items: center;
    margin-bottom: 25rpx;
}

.report-item:last-child {
    margin-bottom: 0;
}

.report-icon {
    width: 60rpx;
    height: 60rpx;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    color: white;
    font-size: 28rpx;
    font-weight: bold;
    margin-right: 20rpx;
}

.report-icon.week {
    background: #2196F3;
}

.report-icon.month {
    background: #FF9800;
}

.report-content {
    flex: 1;
}

.report-title {
    font-size: 28rpx;
    color: #333;
    margin-bottom: 8rpx;
}

.report-value {
    font-size: 26rpx;
    color: #666;
}

.achievement-scroll {
    white-space: nowrap;
}

.achievement-list {
    display: flex;
    gap: 20rpx;
    padding: 20rpx 0;
}

.achievement-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    min-width: 120rpx;
    padding: 20rpx;
    background: white;
    border-radius: 20rpx;
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
    opacity: 0.5;
    transition: all 0.3s ease;
}

.achievement-item.unlocked {
    opacity: 1;
}

.achievement-icon {
    font-size: 40rpx;
    margin-bottom: 10rpx;
}

.achievement-name {
    font-size: 24rpx;
    color: #666;
    text-align: center;
}
</style>