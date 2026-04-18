<template>
    <view class="empty-container">
        <view class="empty-content">
            <view class="empty-icon">
                <text class="icon-text">{{icon}}</text>
            </view>
            <view class="empty-title">{{title}}</view>
            <view class="empty-desc" v-if="description">{{description}}</view>
            <button class="empty-btn" v-if="buttonText" @click="onButtonClick">
                {{buttonText}}
            </button>
        </view>
    </view>
</template>

<script>
export default {
    name: 'EmptyComponent',
    props: {
        icon: {
            type: String,
            default: '📝'
        },
        title: {
            type: String,
            default: '暂无数据'
        },
        description: {
            type: String,
            default: ''
        },
        buttonText: {
            type: String,
            default: ''
        }
    },
    methods: {
        onButtonClick() {
            this.$emit('buttonClick')
        }
    }
}
</script>

<style scoped>
.empty-container {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 400rpx;
    padding: 60rpx;
}

.empty-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
}

.empty-icon {
    width: 120rpx;
    height: 120rpx;
    border-radius: 50%;
    background: #f0f0f0;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 30rpx;
}

.icon-text {
    font-size: 60rpx;
}

.empty-title {
    font-size: 32rpx;
    color: #333;
    margin-bottom: 15rpx;
    font-weight: bold;
}

.empty-desc {
    font-size: 26rpx;
    color: #999;
    line-height: 1.5;
    margin-bottom: 40rpx;
    max-width: 400rpx;
}

.empty-btn {
    padding: 20rpx 40rpx;
    background: #4CAF50;
    color: white;
    border: none;
    border-radius: 50rpx;
    font-size: 28rpx;
}
</style>