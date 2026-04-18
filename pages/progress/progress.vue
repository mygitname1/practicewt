<template>
    <view class="progress-container">
        <!-- 顶部统计卡片 -->
        <view class="stats-section">
            <view class="stats-card">
                <view class="stats-header">
                    <view class="stats-title">学习进度</view>
                    <view class="stats-period">{{currentPeriod}}</view>
                </view>
                
                <view class="stats-grid">
                    <view class="stat-item">
                        <view class="stat-number">{{totalDays}}</view>
                        <view class="stat-label">学习天数</view>
                    </view>
                    <view class="stat-item">
                        <view class="stat-number">{{totalMinutes}}</view>
                        <view class="stat-label">练字时长(分钟)</view>
                    </view>
                    <view class="stat-item">
                        <view class="stat-number">{{totalCharacters}}</view>
                        <view class="stat-label">练习汉字</view>
                    </view>
                    <view class="stat-item">
                        <view class="stat-number">{{averageScore}}</view>
                        <view class="stat-label">平均分数</view>
                    </view>
                </view>
            </view>
        </view>
        
        <!-- 学习日历 -->
        <view class="calendar-section">
            <view class="section-header">
                <view class="section-title">练字日历</view>
                <view class="calendar-nav">
                    <text class="nav-btn" @click="prevMonth">‹</text>
                    <text class="current-month">{{currentMonth}}</text>
                    <text class="nav-btn" @click="nextMonth">›</text>
                </view>
            </view>
            
            <view class="calendar-container">
                <view class="calendar-weekdays">
                    <view 
                        class="weekday" 
                        v-for="day in weekdays" 
                        :key="day"
                    >
                        {{day}}
                    </view>
                </view>
                
                <view class="calendar-grid">
                    <view 
                        class="calendar-day" 
                        v-for="(day, index) in calendarDays" 
                        :key="index"
                        :class="{
                            'other-month': day.otherMonth,
                            'today': day.isToday,
                            'practiced': day.practiced,
                            'perfect': day.perfect
                        }"
                        @click="viewDayDetail(day)"
                    >
                        <text class="day-number">{{day.date}}</text>
                        <view class="day-indicator" v-if="day.practiced"></view>
                    </view>
                </view>
            </view>
        </view>
        
        <!-- 学习成果 -->
        <view class="achievements-section">
            <view class="section-header">
                <view class="section-title">学习成果</view>
                <view class="view-all" @click="viewAllAchievements">查看全部</view>
            </view>
            
            <view class="achievements-grid">
                <view 
                    class="achievement-item"
                    v-for="(achievement, index) in achievements"
                    :key="index"
                    :class="{unlocked: achievement.unlocked}"
                >
                    <view class="achievement-icon">
                        <text>{{achievement.icon}}</text>
                    </view>
                    <view class="achievement-info">
                        <view class="achievement-name">{{achievement.name}}</view>
                        <view class="achievement-desc">{{achievement.desc}}</view>
                        <view class="achievement-progress" v-if="!achievement.unlocked">
                            <view class="progress-bar">
                                <view 
                                    class="progress-fill" 
                                    :style="{width: achievement.progress + '%'}"
                                ></view>
                            </view>
                            <text class="progress-text">{{achievement.progress}}%</text>
                        </view>
                    </view>
                </view>
            </view>
        </view>
        
        <!-- 学习报告 -->
        <view class="report-section">
            <view class="section-header">
                <view class="section-title">详细报告</view>
            </view>
            
            <view class="report-cards">
                <view class="report-card" @click="viewWeeklyReport">
                    <view class="report-icon weekly">周</view>
                    <view class="report-content">
                        <view class="report-title">周报告</view>
                        <view class="report-summary">本周练习{{weeklyData.days}}天</view>
                    </view>
                    <view class="report-arrow">›</view>
                </view>
                
                <view class="report-card" @click="viewMonthlyReport">
                    <view class="report-icon monthly">月</view>
                    <view class="report-content">
                        <view class="report-title">月报告</view>
                        <view class="report-summary">本月目标完成{{monthlyProgress}}%</view>
                    </view>
                    <view class="report-arrow">›</view>
                </view>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            currentPeriod: '本月',
            totalDays: 15,
            totalMinutes: 450,
            totalCharacters: 128,
            averageScore: 85,
            
            currentMonth: '2024年9月',
            weekdays: ['日', '一', '二', '三', '四', '五', '六'],
            calendarDays: [],
            
            achievements: [
                {
                    name: '练字新手',
                    desc: '完成第一次练字',
                    icon: '🎯',
                    unlocked: true,
                    progress: 100
                },
                {
                    name: '坚持一周',
                    desc: '连续练字7天',
                    icon: '💪',
                    unlocked: true,
                    progress: 100
                },
                {
                    name: '百字达人',
                    desc: '练习100个汉字',
                    icon: '✍️',
                    unlocked: false,
                    progress: 75
                },
                {
                    name: '书法大师',
                    desc: '获得10个满分',
                    icon: '🏆',
                    unlocked: false,
                    progress: 30
                }
            ],
            
            weeklyData: {
                days: 5
            },
            monthlyProgress: 68
        }
    },
    
    onLoad() {
        this.initCalendar()
        this.loadProgressData()
    },
    
    methods: {
        initCalendar() {
            // 初始化日历数据
            const today = new Date()
            const year = today.getFullYear()
            const month = today.getMonth()
            
            // 获取本月第一天和最后一天
            const firstDay = new Date(year, month, 1)
            const lastDay = new Date(year, month + 1, 0)
            
            // 获取本月第一天是星期几
            const firstDayWeek = firstDay.getDay()
            
            // 生成日历数组
            this.calendarDays = []
            
            // 添加上月的日期（填充）
            for (let i = firstDayWeek - 1; i >= 0; i--) {
                const date = new Date(firstDay.getTime() - (i + 1) * 24 * 60 * 60 * 1000)
                this.calendarDays.push({
                    date: date.getDate(),
                    otherMonth: true,
                    practiced: false,
                    isToday: false
                })
            }
            
            // 添加本月的日期
            for (let date = 1; date <= lastDay.getDate(); date++) {
                const currentDate = new Date(year, month, date)
                const isToday = this.isSameDay(currentDate, today)
                const practiced = this.isPracticedDay(currentDate)
                
                this.calendarDays.push({
                    date: date,
                    otherMonth: false,
                    practiced: practiced,
                    perfect: practiced && Math.random() > 0.7, // 模拟完美练习
                    isToday: isToday
                })
            }
            
            // 填充下月日期
            const remainingDays = 42 - this.calendarDays.length // 6行 * 7列
            for (let date = 1; date <= remainingDays; date++) {
                this.calendarDays.push({
                    date: date,
                    otherMonth: true,
                    practiced: false,
                    isToday: false
                })
            }
        },
        
        isSameDay(date1, date2) {
            return date1.getFullYear() === date2.getFullYear() &&
                   date1.getMonth() === date2.getMonth() &&
                   date1.getDate() === date2.getDate()
        },
        
        isPracticedDay(date) {
            // 模拟练习记录
            const practiceData = uni.getStorageSync('practiceCalendar') || {}
            const dateKey = date.toDateString()
            return practiceData[dateKey] || Math.random() > 0.6
        },
        
        loadProgressData() {
            // 从本地存储加载进度数据
            const progressData = uni.getStorageSync('progressData') || {}
            if (progressData.totalDays) {
                this.totalDays = progressData.totalDays
                this.totalMinutes = progressData.totalMinutes
                this.totalCharacters = progressData.totalCharacters
                this.averageScore = progressData.averageScore
            }
        },
        
        prevMonth() {
            // 切换到上个月
            uni.showToast({
                title: '上月数据加载中',
                icon: 'none'
            })
        },
        
        nextMonth() {
            // 切换到下个月
            uni.showToast({
                title: '下月数据加载中',
                icon: 'none'
            })
        },
        
        viewDayDetail(day) {
            if (day.otherMonth || !day.practiced) return
            
            uni.showModal({
                title: `${this.currentMonth}${day.date}日`,
                content: `练字时长: 30分钟\n练习汉字: 8个\n平均分数: 88分`,
                showCancel: false
            })
        },
        
        viewAllAchievements() {
            uni.showToast({
                title: '成就页面开发中',
                icon: 'none'
            })
        },
        
        viewWeeklyReport() {
            uni.showToast({
                title: '周报告页面开发中',
                icon: 'none'
            })
        },
        
        viewMonthlyReport() {
            uni.showToast({
                title: '月报告页面开发中',
                icon: 'none'
            })
        }
    }
}
</script>

<style scoped>
.progress-container {
    min-height: 100vh;
    background: #f8f8f8;
    padding-bottom: 20rpx;
}

.stats-section {
    background: linear-gradient(135deg, #4CAF50, #81C784);
    padding: 30rpx;
    border-radius: 0 0 40rpx 40rpx;
}

.stats-card {
    background: rgba(255, 255, 255, 0.15);
    border-radius: 25rpx;
    padding: 30rpx;
    backdrop-filter: blur(10rpx);
}

.stats-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30rpx;
}

.stats-title {
    font-size: 36rpx;
    font-weight: bold;
    color: white;
}

.stats-period {
    font-size: 28rpx;
    color: rgba(255, 255, 255, 0.8);
}

.stats-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 30rpx;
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
    font-size: 26rpx;
    color: rgba(255, 255, 255, 0.8);
}

.calendar-section, .achievements-section, .report-section {
    margin: 30rpx;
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

.calendar-nav {
    display: flex;
    align-items: center;
    gap: 20rpx;
}

.nav-btn {
    width: 60rpx;
    height: 60rpx;
    background: #4CAF50;
    color: white;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 32rpx;
}

.current-month {
    font-size: 28rpx;
    color: #666;
    min-width: 150rpx;
    text-align: center;
}

.calendar-container {
    background: white;
    border-radius: 25rpx;
    padding: 30rpx;
    box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.1);
}

.calendar-weekdays {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 10rpx;
    margin-bottom: 20rpx;
}

.weekday {
    text-align: center;
    font-size: 26rpx;
    color: #999;
    padding: 10rpx 0;
}

.calendar-grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 10rpx;
}

.calendar-day {
    aspect-ratio: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    position: relative;
    border-radius: 15rpx;
    transition: all 0.3s ease;
}

.calendar-day.other-month {
    opacity: 0.3;
}

.calendar-day.today {
    background: #4CAF50;
    color: white;
}

.calendar-day.practiced {
    background: #E8F5E8;
}

.calendar-day.perfect {
    background: #4CAF50;
    color: white;
}

.day-number {
    font-size: 28rpx;
}

.day-indicator {
    width: 12rpx;
    height: 12rpx;
    background: #4CAF50;
    border-radius: 50%;
    position: absolute;
    bottom: 8rpx;
}

.calendar-day.perfect .day-indicator {
    background: white;
}

.view-all {
    font-size: 28rpx;
    color: #4CAF50;
}

.achievements-grid {
    display: flex;
    flex-direction: column;
    gap: 20rpx;
}

.achievement-item {
    background: white;
    border-radius: 25rpx;
    padding: 30rpx;
    display: flex;
    align-items: center;
    box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.1);
    opacity: 0.6;
    transition: all 0.3s ease;
}

.achievement-item.unlocked {
    opacity: 1;
}

.achievement-icon {
    width: 80rpx;
    height: 80rpx;
    border-radius: 50%;
    background: #f0f0f0;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 40rpx;
    margin-right: 30rpx;
}

.achievement-info {
    flex: 1;
}

.achievement-name {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 10rpx;
}

.achievement-desc {
    font-size: 26rpx;
    color: #666;
    margin-bottom: 15rpx;
}

.achievement-progress {
    display: flex;
    align-items: center;
    gap: 15rpx;
}

.progress-bar {
    flex: 1;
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

.progress-text {
    font-size: 24rpx;
    color: #999;
    min-width: 60rpx;
}

.report-cards {
    display: flex;
    flex-direction: column;
    gap: 20rpx;
}

.report-card {
    background: white;
    border-radius: 25rpx;
    padding: 30rpx;
    display: flex;
    align-items: center;
    box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
}

.report-card:active {
    transform: scale(0.98);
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
    margin-right: 30rpx;
}

.report-icon.weekly {
    background: #2196F3;
}

.report-icon.monthly {
    background: #FF9800;
}

.report-content {
    flex: 1;
}

.report-title {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 8rpx;
}

.report-summary {
    font-size: 26rpx;
    color: #666;
}

.report-arrow {
    font-size: 40rpx;
    color: #ccc;
}
</style>