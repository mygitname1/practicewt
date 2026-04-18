<template>
    <view class="launch-container">
        <!-- 背景渐变 -->
        <view class="background-gradient"></view>
        
        <!-- 主要内容 -->
        <view class="content">
            <!-- Logo和标题区域 -->
            <view class="logo-section">
                <view class="logo-container">
                    <view class="logo-placeholder">
                        <text class="logo-char">字</text>
                    </view>
                </view>
                <view class="app-name">儿童练字宝</view>
                <view class="app-slogan">让孩子爱上汉字书写</view>
            </view>
            
            <!-- 装饰元素 -->
            <view class="decoration">
                <view class="floating-char char1">字</view>
                <view class="floating-char char2">练</view>
                <view class="floating-char char3">书</view>
            </view>
        </view>
        
        <!-- 底部版权信息 -->
        <view class="footer">
            <text class="copyright">© 2024 儿童练字宝 版权所有</text>
        </view>
        
        <!-- 加载进度条 -->
        <view class="loading-container">
            <view class="loading-bar">
                <view class="loading-progress" :style="{width: loadingProgress + '%'}"></view>
            </view>
            <text class="loading-text">{{loadingText}}</text>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            loadingProgress: 0,
            loadingText: '正在加载...'
        }
    },
    onLoad() {
        this.initApp()
    },
    methods: {
        initApp() {
            // 模拟加载过程
            const loadingTexts = [
                '正在加载...',
                '准备汉字资源...',
                '初始化练字环境...',
                '加载完成！'
            ]
            
            let currentStep = 0
            const interval = setInterval(() => {
                this.loadingProgress += 25
                this.loadingText = loadingTexts[currentStep]
                
                if (this.loadingProgress >= 100) {
                    clearInterval(interval)
                    setTimeout(() => {
                        this.checkFirstLaunch()
                    }, 500)
                }
                currentStep++
            }, 800)
        },
        
        checkFirstLaunch() {
            // 检查是否首次启动
            const hasLaunched = uni.getStorageSync('hasLaunched')
            
            if (hasLaunched) {
                // 已经启动过，跳转到登录页或主页
                const isLoggedIn = uni.getStorageSync('isLoggedIn')
                if (isLoggedIn) {
                    uni.reLaunch({
                        url: '/pages/index/index'
                    })
                } else {
                    uni.reLaunch({
                        url: '/pages/login/login'
                    })
                }
            } else {
                // 首次启动，跳转到引导页
                uni.reLaunch({
                    url: '/pages/guide/guide'
                })
            }
        }
    }
}
</script>

<style scoped>
.launch-container {
    position: relative;
    width: 100vw;
    height: 100vh;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}

.background-gradient {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #4CAF50, #81C784, #A5D6A7);
    z-index: -1;
}

.content {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    position: relative;
    padding: 0 60rpx;
}

.logo-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    animation: fadeInUp 1s ease-out;
}

.logo-container {
    width: 200rpx;
    height: 200rpx;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.9);
    display: flex;
    justify-content: center;
    align-items: center;
    box-shadow: 0 10rpx 30rpx rgba(0, 0, 0, 0.1);
    margin-bottom: 40rpx;
}

.logo-placeholder {
    width: 120rpx;
    height: 120rpx;
    background: #4CAF50;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
}

.logo-char {
    color: white;
    font-size: 60rpx;
    font-weight: bold;
}

.app-name {
    font-size: 60rpx;
    font-weight: bold;
    color: white;
    text-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.1);
    margin-bottom: 20rpx;
}

.app-slogan {
    font-size: 32rpx;
    color: rgba(255, 255, 255, 0.9);
    text-align: center;
    line-height: 1.5;
}

.decoration {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
}

.floating-char {
    position: absolute;
    font-size: 80rpx;
    font-weight: bold;
    color: rgba(255, 255, 255, 0.1);
    animation: float 6s ease-in-out infinite;
}

.char1 {
    top: 20%;
    left: 10%;
    animation-delay: 0s;
}

.char2 {
    top: 40%;
    right: 15%;
    animation-delay: 2s;
}

.char3 {
    bottom: 30%;
    left: 20%;
    animation-delay: 4s;
}

.footer {
    padding: 40rpx 0;
}

.copyright {
    font-size: 24rpx;
    color: rgba(255, 255, 255, 0.7);
}

.loading-container {
    position: absolute;
    bottom: 120rpx;
    left: 50%;
    transform: translateX(-50%);
    width: 300rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.loading-bar {
    width: 100%;
    height: 8rpx;
    background: rgba(255, 255, 255, 0.3);
    border-radius: 4rpx;
    overflow: hidden;
    margin-bottom: 20rpx;
}

.loading-progress {
    height: 100%;
    background: white;
    transition: width 0.3s ease;
    border-radius: 4rpx;
}

.loading-text {
    font-size: 28rpx;
    color: rgba(255, 255, 255, 0.9);
    text-align: center;
}

/* 动画效果 */
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(60rpx);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes float {
    0%, 100% {
        transform: translateY(0) rotate(0deg);
    }
    25% {
        transform: translateY(-20rpx) rotate(5deg);
    }
    50% {
        transform: translateY(-40rpx) rotate(0deg);
    }
    75% {
        transform: translateY(-20rpx) rotate(-5deg);
    }
}
</style>