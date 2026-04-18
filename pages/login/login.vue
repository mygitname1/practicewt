<template>
    <view class="login-container">
        <!-- 背景装饰 -->
        <view class="background-decoration">
            <view class="decoration-circle circle1"></view>
            <view class="decoration-circle circle2"></view>
            <view class="decoration-circle circle3"></view>
        </view>
        
        <!-- 顶部Logo区域 -->
        <view class="header-section">
            <view class="logo-container">
                <view class="logo-placeholder">
                    <text class="logo-text">字</text>
                </view>
            </view>
            <view class="app-title">儿童练字宝</view>
            <view class="welcome-text">欢迎来到汉字世界</view>
        </view>
        
        <!-- 登录表单区域 -->
        <view class="form-container">
            <view class="form-header">
                <view class="tab-container">
                    <view 
                        class="tab-item" 
                        :class="{active: currentTab === 'login'}" 
                        @click="switchTab('login')"
                    >
                        登录
                    </view>
                    <view 
                        class="tab-item" 
                        :class="{active: currentTab === 'register'}" 
                        @click="switchTab('register')"
                    >
                        注册
                    </view>
                </view>
            </view>
            
            <!-- 登录表单 -->
            <view class="form-content" v-if="currentTab === 'login'">
                <view class="input-group">
                    <view class="input-label">手机号/用户名</view>
                    <input 
                        class="input-field" 
                        v-model="loginForm.username" 
                        placeholder="请输入手机号或用户名"
                        maxlength="20"
                    />
                </view>
                
                <view class="input-group">
                    <view class="input-label">密码</view>
                    <input 
                        class="input-field" 
                        v-model="loginForm.password" 
                        placeholder="请输入密码"
                        :password="!showPassword"
                        maxlength="20"
                    />
                    <view class="password-toggle" @click="togglePassword">
                        <text>{{showPassword ? '隐藏' : '显示'}}</text>
                    </view>
                </view>
                
                <view class="form-options">
                    <label class="checkbox-item">
                        <checkbox :checked="rememberPassword" @click="toggleRemember"/>
                        <text>记住密码</text>
                    </label>
                    <view class="forgot-password" @click="forgotPassword">
                        忘记密码？
                    </view>
                </view>
                
                <button class="submit-btn" @click="handleLogin" :disabled="loginLoading">
                    <text v-if="!loginLoading">登录</text>
                    <text v-else>登录中...</text>
                </button>
            </view>
            
            <!-- 注册表单 -->
            <view class="form-content" v-else>
                <view class="input-group">
                    <view class="input-label">手机号</view>
                    <input 
                        class="input-field" 
                        v-model="registerForm.phone" 
                        placeholder="请输入手机号"
                        type="number"
                        maxlength="11"
                    />
                </view>
                
                <view class="input-group">
                    <view class="input-label">验证码</view>
                    <view class="verification-container">
                        <input 
                            class="input-field verification-input" 
                            v-model="registerForm.code" 
                            placeholder="请输入验证码"
                            type="number"
                            maxlength="6"
                        />
                        <button 
                            class="code-btn" 
                            @click="sendCode" 
                            :disabled="codeCountdown > 0"
                        >
                            <text v-if="codeCountdown === 0">获取验证码</text>
                            <text v-else>{{codeCountdown}}秒后重发</text>
                        </button>
                    </view>
                </view>
                
                <view class="input-group">
                    <view class="input-label">密码</view>
                    <input 
                        class="input-field" 
                        v-model="registerForm.password" 
                        placeholder="请设置6-20位密码"
                        :password="!showRegPassword"
                        maxlength="20"
                    />
                    <view class="password-toggle" @click="toggleRegPassword">
                        <text>{{showRegPassword ? '隐藏' : '显示'}}</text>
                    </view>
                </view>
                
                <view class="input-group">
                    <view class="input-label">确认密码</view>
                    <input 
                        class="input-field" 
                        v-model="registerForm.confirmPassword" 
                        placeholder="请再次输入密码"
                        :password="!showRegPassword"
                        maxlength="20"
                    />
                </view>
                
                <view class="agreement-section">
                    <label class="checkbox-item">
                        <checkbox :checked="agreeTerms" @click="toggleAgree"/>
                        <text>我已阅读并同意</text>
                    </label>
                    <text class="agreement-link" @click="showAgreement">《用户协议》</text>
                    <text>和</text>
                    <text class="agreement-link" @click="showPrivacy">《隐私政策》</text>
                </view>
                
                <button class="submit-btn" @click="handleRegister" :disabled="registerLoading">
                    <text v-if="!registerLoading">注册</text>
                    <text v-else>注册中...</text>
                </button>
            </view>
        </view>
        
        <!-- 其他登录方式 -->
        <view class="other-login">
            <view class="divider">
                <view class="divider-line"></view>
                <text class="divider-text">其他登录方式</text>
                <view class="divider-line"></view>
            </view>
            
            <view class="social-login">
                <view class="social-item" @click="wechatLogin">
                    <view class="social-icon wechat">微</view>
                    <text class="social-text">微信登录</text>
                </view>
                <view class="social-item" @click="guestLogin">
                    <view class="social-icon guest">游</view>
                    <text class="social-text">游客体验</text>
                </view>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            currentTab: 'login',
            showPassword: false,
            showRegPassword: false,
            rememberPassword: false,
            agreeTerms: false,
            loginLoading: false,
            registerLoading: false,
            codeCountdown: 0,
            
            loginForm: {
                username: '',
                password: ''
            },
            
            registerForm: {
                phone: '',
                code: '',
                password: '',
                confirmPassword: ''
            }
        }
    },
    
    onLoad() {
        // 检查是否记住了登录信息
        this.loadRememberedData()
    },
    
    methods: {
        switchTab(tab) {
            this.currentTab = tab
        },
        
        togglePassword() {
            this.showPassword = !this.showPassword
        },
        
        toggleRegPassword() {
            this.showRegPassword = !this.showRegPassword
        },
        
        toggleRemember() {
            this.rememberPassword = !this.rememberPassword
        },
        
        toggleAgree() {
            this.agreeTerms = !this.agreeTerms
        },
        
        loadRememberedData() {
            const remembered = uni.getStorageSync('rememberedLogin')
            if (remembered) {
                this.loginForm.username = remembered.username
                this.loginForm.password = remembered.password
                this.rememberPassword = true
            }
        },
        
        async handleLogin() {
            // 表单验证
            if (!this.loginForm.username) {
                uni.showToast({
                    title: '请输入用户名',
                    icon: 'none'
                })
                return
            }
            
            if (!this.loginForm.password) {
                uni.showToast({
                    title: '请输入密码',
                    icon: 'none'
                })
                return
            }
            
            this.loginLoading = true
            
            try {
                // 模拟登录请求
                await this.simulateLogin()
                
                // 保存登录信息
                if (this.rememberPassword) {
                    uni.setStorageSync('rememberedLogin', {
                        username: this.loginForm.username,
                        password: this.loginForm.password
                    })
                } else {
                    uni.removeStorageSync('rememberedLogin')
                }
                
                // 保存登录状态
                uni.setStorageSync('isLoggedIn', true)
                uni.setStorageSync('userInfo', {
                    username: this.loginForm.username,
                    userId: 'user_' + Date.now()
                })
                
                uni.showToast({
                    title: '登录成功',
                    icon: 'success'
                })
                
                // 跳转到主页
                setTimeout(() => {
                    uni.reLaunch({
                        url: '/pages/index/index'
                    })
                }, 1000)
                
            } catch (error) {
                uni.showToast({
                    title: error.message || '登录失败',
                    icon: 'none'
                })
            } finally {
                this.loginLoading = false
            }
        },
        
        async handleRegister() {
            // 表单验证
            if (!this.validateRegisterForm()) {
                return
            }
            
            this.registerLoading = true
            
            try {
                // 模拟注册请求
                await this.simulateRegister()
                
                uni.showToast({
                    title: '注册成功',
                    icon: 'success'
                })
                
                // 自动切换到登录页面
                setTimeout(() => {
                    this.currentTab = 'login'
                    this.loginForm.username = this.registerForm.phone
                }, 1000)
                
            } catch (error) {
                uni.showToast({
                    title: error.message || '注册失败',
                    icon: 'none'
                })
            } finally {
                this.registerLoading = false
            }
        },
        
        validateRegisterForm() {
            if (!this.registerForm.phone) {
                uni.showToast({title: '请输入手机号', icon: 'none'})
                return false
            }
            
            if (!/^1[3-9]\d{9}$/.test(this.registerForm.phone)) {
                uni.showToast({title: '手机号格式不正确', icon: 'none'})
                return false
            }
            
            if (!this.registerForm.code) {
                uni.showToast({title: '请输入验证码', icon: 'none'})
                return false
            }
            
            if (!this.registerForm.password) {
                uni.showToast({title: '请输入密码', icon: 'none'})
                return false
            }
            
            if (this.registerForm.password.length < 6) {
                uni.showToast({title: '密码至少6位', icon: 'none'})
                return false
            }
            
            if (this.registerForm.password !== this.registerForm.confirmPassword) {
                uni.showToast({title: '两次密码不一致', icon: 'none'})
                return false
            }
            
            if (!this.agreeTerms) {
                uni.showToast({title: '请同意用户协议', icon: 'none'})
                return false
            }
            
            return true
        },
        
        async sendCode() {
            if (!this.registerForm.phone) {
                uni.showToast({title: '请先输入手机号', icon: 'none'})
                return
            }
            
            if (!/^1[3-9]\d{9}$/.test(this.registerForm.phone)) {
                uni.showToast({title: '手机号格式不正确', icon: 'none'})
                return
            }
            
            // 开始倒计时
            this.codeCountdown = 60
            const timer = setInterval(() => {
                this.codeCountdown--
                if (this.codeCountdown <= 0) {
                    clearInterval(timer)
                }
            }, 1000)
            
            // 模拟发送验证码
            uni.showToast({
                title: '验证码已发送',
                icon: 'success'
            })
        },
        
        forgotPassword() {
            uni.showToast({
                title: '请联系客服找回密码',
                icon: 'none'
            })
        },
        
        wechatLogin() {
            uni.showToast({
                title: '微信登录功能开发中',
                icon: 'none'
            })
        },
        
        guestLogin() {
            // 游客登录
            uni.setStorageSync('isLoggedIn', true)
            uni.setStorageSync('userInfo', {
                username: '游客用户',
                userId: 'guest_' + Date.now(),
                isGuest: true
            })
            
            uni.showToast({
                title: '游客登录成功',
                icon: 'success'
            })
            
            setTimeout(() => {
                uni.reLaunch({
                    url: '/pages/index/index'
                })
            }, 1000)
        },
        
        showAgreement() {
            uni.showModal({
                title: '用户协议',
                content: '这里是用户协议的详细内容...',
                showCancel: false
            })
        },
        
        showPrivacy() {
            uni.showModal({
                title: '隐私政策',
                content: '这里是隐私政策的详细内容...',
                showCancel: false
            })
        },
        
        // 模拟API调用
        simulateLogin() {
            return new Promise((resolve, reject) => {
                setTimeout(() => {
                    if (this.loginForm.username === 'admin' && this.loginForm.password === '123456') {
                        resolve()
                    } else {
                        // 为演示目的，任何用户名密码都可以登录
                        resolve()
                    }
                }, 1000)
            })
        },
        
        simulateRegister() {
            return new Promise((resolve, reject) => {
                setTimeout(() => {
                    resolve()
                }, 1000)
            })
        }
    }
}
</script>

<style scoped>
.login-container {
    min-height: 100vh;
    background: linear-gradient(135deg, #4CAF50, #81C784);
    position: relative;
    padding: 0 40rpx;
    box-sizing: border-box;
}

.background-decoration {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    pointer-events: none;
}

.decoration-circle {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.1);
}

.circle1 {
    width: 200rpx;
    height: 200rpx;
    top: 10%;
    right: -50rpx;
    animation: float 6s ease-in-out infinite;
}

.circle2 {
    width: 150rpx;
    height: 150rpx;
    top: 30%;
    left: -30rpx;
    animation: float 8s ease-in-out infinite reverse;
}

.circle3 {
    width: 100rpx;
    height: 100rpx;
    bottom: 20%;
    right: 20%;
    animation: float 10s ease-in-out infinite;
}

.header-section {
    text-align: center;
    padding: 100rpx 0 80rpx;
}

.logo-container {
    margin-bottom: 40rpx;
}

.logo-placeholder {
    width: 120rpx;
    height: 120rpx;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.9);
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 0 auto;
    box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.1);
}

.logo-text {
    font-size: 60rpx;
    font-weight: bold;
    color: #4CAF50;
}

.app-title {
    font-size: 48rpx;
    font-weight: bold;
    color: white;
    margin-bottom: 20rpx;
    text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.1);
}

.welcome-text {
    font-size: 28rpx;
    color: rgba(255, 255, 255, 0.8);
}

.form-container {
    background: white;
    border-radius: 30rpx;
    padding: 0;
    box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.1);
    margin-bottom: 60rpx;
}

.form-header {
    border-bottom: 2rpx solid #f0f0f0;
}

.tab-container {
    display: flex;
    height: 100rpx;
}

.tab-item {
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 32rpx;
    color: #999;
    position: relative;
    transition: all 0.3s ease;
}

.tab-item.active {
    color: #4CAF50;
    font-weight: bold;
}

.tab-item.active::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 60rpx;
    height: 4rpx;
    background: #4CAF50;
    border-radius: 2rpx;
}

.form-content {
    padding: 40rpx;
}

.input-group {
    margin-bottom: 30rpx;
    position: relative;
}

.input-label {
    font-size: 28rpx;
    color: #333;
    margin-bottom: 15rpx;
    font-weight: 500;
}

.input-field {
    width: 100%;
    height: 88rpx;
    padding: 0 20rpx;
    border: 2rpx solid #e0e0e0;
    border-radius: 20rpx;
    font-size: 32rpx;
    color: #333;
    background: #fafafa;
    box-sizing: border-box;
}

.input-field:focus {
    border-color: #4CAF50;
    background: white;
}

.password-toggle {
    position: absolute;
    right: 20rpx;
    top: 50rpx;
    color: #4CAF50;
    font-size: 28rpx;
}

.verification-container {
    display: flex;
    gap: 20rpx;
}

.verification-input {
    flex: 1;
}

.code-btn {
    width: 200rpx;
    height: 88rpx;
    background: #4CAF50;
    color: white;
    border: none;
    border-radius: 20rpx;
    font-size: 28rpx;
    display: flex;
    justify-content: center;
    align-items: center;
}

.code-btn:disabled {
    background: #ccc;
}

.form-options {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 40rpx;
}

.checkbox-item {
    display: flex;
    align-items: center;
    font-size: 28rpx;
    color: #666;
}

.checkbox-item checkbox {
    margin-right: 10rpx;
}

.forgot-password {
    color: #4CAF50;
    font-size: 28rpx;
}

.agreement-section {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    font-size: 26rpx;
    color: #666;
    margin-bottom: 40rpx;
    line-height: 1.5;
}

.agreement-link {
    color: #4CAF50;
    margin: 0 5rpx;
}

.submit-btn {
    width: 100%;
    height: 88rpx;
    background: linear-gradient(135deg, #4CAF50, #45a049);
    color: white;
    border: none;
    border-radius: 44rpx;
    font-size: 32rpx;
    font-weight: bold;
    display: flex;
    justify-content: center;
    align-items: center;
    box-shadow: 0 6rpx 20rpx rgba(76, 175, 80, 0.3);
    transition: all 0.3s ease;
}

.submit-btn:disabled {
    background: #ccc;
    box-shadow: none;
}

.submit-btn:active {
    transform: translateY(2rpx);
}

.other-login {
    padding-bottom: 40rpx;
}

.divider {
    display: flex;
    align-items: center;
    margin-bottom: 40rpx;
}

.divider-line {
    flex: 1;
    height: 2rpx;
    background: rgba(255, 255, 255, 0.3);
}

.divider-text {
    margin: 0 30rpx;
    color: rgba(255, 255, 255, 0.8);
    font-size: 26rpx;
}

.social-login {
    display: flex;
    justify-content: center;
    gap: 80rpx;
}

.social-item {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.social-icon {
    width: 100rpx;
    height: 100rpx;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 40rpx;
    font-weight: bold;
    color: white;
    margin-bottom: 15rpx;
}

.social-icon.wechat {
    background: #07C160;
}

.social-icon.guest {
    background: #FF9800;
}

.social-text {
    font-size: 26rpx;
    color: rgba(255, 255, 255, 0.8);
}

@keyframes float {
    0%, 100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-20rpx);
    }
}
</style>