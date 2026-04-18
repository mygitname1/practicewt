<script>
export default {
    onLaunch: function() {
        console.log('App Launch')
    },
    onShow: function() {
        console.log('App Show')
    },
    onHide: function() {
        console.log('App Hide')
    }
}
</script>

<style>
@import "./static/css/common.css";
@import "./static/css/icons.css";

/*每个页面公共css */
.container {
    height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    padding: 200rpx 0;
    box-sizing: border-box;
}

/* 通用按钮样式 */
.btn-primary {
    background: linear-gradient(135deg, #4CAF50, #45a049);
    color: white;
    border: none;
    border-radius: 50rpx;
    padding: 20rpx 40rpx;
    font-size: 32rpx;
    box-shadow: 0 4rpx 12rpx rgba(76, 175, 80, 0.3);
}

.btn-primary:hover {
    background: linear-gradient(135deg, #45a049, #4CAF50);
}

/* 通用输入框样式 */
.input-field {
    width: 100%;
    padding: 20rpx;
    border: 2rpx solid #e0e0e0;
    border-radius: 20rpx;
    font-size: 32rpx;
    margin-bottom: 20rpx;
}

.input-field:focus {
    border-color: #4CAF50;
}

/* 卡片样式 */
.card {
    background: white;
    border-radius: 20rpx;
    padding: 30rpx;
    margin: 20rpx;
    box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.1);
}

/* 文字样式 */
.title {
    font-size: 40rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 20rpx;
}

.subtitle {
    font-size: 32rpx;
    color: #666;
    margin-bottom: 15rpx;
}

.text {
    font-size: 28rpx;
    color: #999;
    line-height: 1.5;
}

/* 图标样式 */
.icon {
    width: 60rpx;
    height: 60rpx;
}

.icon-large {
    width: 120rpx;
    height: 120rpx;
}
</style>