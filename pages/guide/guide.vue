<template>
    <view class="guide-container">
        <!-- 轮播图区域 -->
        <swiper 
            class="guide-swiper" 
            :indicator-dots="true"
            :autoplay="false"
            :current="currentIndex"
            @change="onSwiperChange"
            indicator-color="rgba(255, 255, 255, 0.3)"
            indicator-active-color="#ffffff"
        >
            <!-- 第一页：欢迎使用 -->
            <swiper-item>
                <view class="guide-page page1">
                    <view class="guide-image">
                        <image src="/static/images/guide1.png" mode="aspectFit"></image>
                    </view>
                    <view class="guide-content">
                        <view class="guide-title">欢迎来到儿童练字宝</view>
                        <view class="guide-desc">
                            专为3-12岁儿童设计的趣味练字应用
                            <br>让孩子在游戏中爱上汉字书写
                        </view>
                    </view>
                </view>
            </swiper-item>
            
            <!-- 第二页：智能练字 -->
            <swiper-item>
                <view class="guide-page page2">
                    <view class="guide-image">
                        <image src="/static/images/guide2.png" mode="aspectFit"></image>
                    </view>
                    <view class="guide-content">
                        <view class="guide-title">智能练字系统</view>
                        <view class="guide-desc">
                            AI智能识别笔画，实时纠正书写错误
                            <br>让每一笔都更加标准规范
                        </view>
                    </view>
                </view>
            </swiper-item>
            
            <!-- 第三页：趣味学习 -->
            <swiper-item>
                <view class="guide-page page3">
                    <view class="guide-image">
                        <image src="/static/images/guide3.png" mode="aspectFit"></image>
                    </view>
                    <view class="guide-content">
                        <view class="guide-title">趣味化学习体验</view>
                        <view class="guide-desc">
                            游戏化练字过程，积分奖励机制
                            <br>让学习变得更有趣更有动力
                        </view>
                    </view>
                </view>
            </swiper-item>
            
            <!-- 第四页：个性化学习 -->
            <swiper-item>
                <view class="guide-page page4">
                    <view class="guide-image">
                        <image src="/static/images/guide4.png" mode="aspectFit"></image>
                    </view>
                    <view class="guide-content">
                        <view class="guide-title">个性化学习路径</view>
                        <view class="guide-desc">
                            根据年龄和能力定制学习内容
                            <br>科学规划每个阶段的学习目标
                        </view>
                    </view>
                </view>
            </swiper-item>
        </swiper>
        
        <!-- 底部操作区域 -->
        <view class="guide-bottom">
            <!-- 跳过按钮 -->
            <view class="skip-btn" @click="skipGuide" v-if="currentIndex < 3">
                跳过
            </view>
            
            <!-- 下一步/开始体验按钮 -->
            <view class="next-btn" @click="nextStep">
                <text v-if="currentIndex < 3">下一步</text>
                <text v-else>开始体验</text>
            </view>
        </view>
        
        <!-- 自定义指示器 -->
        <view class="custom-indicators">
            <view 
                class="indicator-dot" 
                :class="{active: index === currentIndex}"
                v-for="(item, index) in guidePages" 
                :key="index"
                @click="goToPage(index)"
            ></view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            currentIndex: 0,
            guidePages: [
                {
                    title: '欢迎来到儿童练字宝',
                    desc: '专为3-12岁儿童设计的趣味练字应用',
                    image: '/static/images/guide1.png'
                },
                {
                    title: '智能练字系统',
                    desc: 'AI智能识别笔画，实时纠正书写错误',
                    image: '/static/images/guide2.png'
                },
                {
                    title: '趣味化学习体验',
                    desc: '游戏化练字过程，积分奖励机制',
                    image: '/static/images/guide3.png'
                },
                {
                    title: '个性化学习路径',
                    desc: '根据年龄和能力定制学习内容',
                    image: '/static/images/guide4.png'
                }
            ]
        }
    },
    onLoad() {
        // 设置状态栏为透明
        uni.setNavigationBarColor({
            frontColor: '#ffffff',
            backgroundColor: 'transparent'
        })
    },
    methods: {
        onSwiperChange(e) {
            this.currentIndex = e.detail.current
        },
        
        nextStep() {
            if (this.currentIndex < 3) {
                this.currentIndex++
            } else {
                this.startApp()
            }
        },
        
        skipGuide() {
            this.startApp()
        },
        
        goToPage(index) {
            this.currentIndex = index
        },
        
        startApp() {
            // 标记已完成引导
            uni.setStorageSync('hasLaunched', true)
            
            // 跳转到登录页
            uni.reLaunch({
                url: '/pages/login/login'
            })
        }
    }
}
</script>

<style scoped>
.guide-container {
    width: 100vw;
    height: 100vh;
    background: linear-gradient(135deg, #4CAF50, #81C784);
    position: relative;
    overflow: hidden;
}

.guide-swiper {
    height: 100vh;
}

.guide-page {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 100rpx 60rpx 200rpx;
    height: 100%;
    box-sizing: border-box;
}

.guide-image {
    width: 500rpx;
    height: 400rpx;
    margin-bottom: 80rpx;
    display: flex;
    justify-content: center;
    align-items: center;
}

.guide-image image {
    width: 100%;
    height: 100%;
}

.guide-content {
    text-align: center;
    color: white;
}

.guide-title {
    font-size: 48rpx;
    font-weight: bold;
    margin-bottom: 40rpx;
    text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.1);
}

.guide-desc {
    font-size: 32rpx;
    line-height: 1.6;
    opacity: 0.9;
    max-width: 600rpx;
}

.guide-bottom {
    position: absolute;
    bottom: 80rpx;
    left: 0;
    right: 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 60rpx;
}

.skip-btn {
    padding: 20rpx 40rpx;
    font-size: 32rpx;
    color: rgba(255, 255, 255, 0.8);
    border: 2rpx solid rgba(255, 255, 255, 0.3);
    border-radius: 50rpx;
    background: rgba(255, 255, 255, 0.1);
}

.next-btn {
    padding: 20rpx 60rpx;
    font-size: 32rpx;
    color: #4CAF50;
    background: white;
    border-radius: 50rpx;
    font-weight: bold;
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
}

.next-btn:active {
    transform: scale(0.95);
}

.custom-indicators {
    position: absolute;
    bottom: 160rpx;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    gap: 20rpx;
}

.indicator-dot {
    width: 20rpx;
    height: 20rpx;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.3);
    transition: all 0.3s ease;
}

.indicator-dot.active {
    background: white;
    transform: scale(1.2);
}

/* 不同页面的背景渐变 */
.page1 {
    background: linear-gradient(135deg, #4CAF50, #81C784);
}

.page2 {
    background: linear-gradient(135deg, #2196F3, #64B5F6);
}

.page3 {
    background: linear-gradient(135deg, #FF9800, #FFB74D);
}

.page4 {
    background: linear-gradient(135deg, #9C27B0, #BA68C8);
}
</style>