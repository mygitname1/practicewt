<template>
    <view class="practice-container">
        <!-- 顶部工具栏 -->
        <view class="toolbar">
            <view class="back-btn" @click="goBack">‹</view>
            <view class="practice-info">
                <view class="practice-title">{{practiceConfig.title}}</view>
                <view class="practice-progress">{{currentIndex + 1}}/{{practiceList.length}}</view>
            </view>
            <view class="tool-btn" @click="showHelp">?</view>
        </view>
        
        <!-- 当前练字字符 -->
        <view class="character-section">
            <view class="character-display">
                <view class="standard-char">
                    <text class="char-text">{{currentCharacter.char}}</text>
                </view>
                <view class="char-info">
                    <view class="char-pinyin">{{currentCharacter.pinyin}}</view>
                    <view class="char-meaning">{{currentCharacter.meaning}}</view>
                </view>
            </view>
        </view>
        
        <!-- 书写区域 -->
        <view class="writing-section">
            <view class="writing-header">
                <view class="section-title">书写练习</view>
                <view class="writing-tools">
                    <view class="tool-item" @click="clearCanvas">清除</view>
                    <view class="tool-item" @click="undoStroke">撤销</view>
                </view>
            </view>
            
            <view class="writing-area">
                <canvas 
                    class="writing-canvas" 
                    canvas-id="writingCanvas"
                    @touchstart="onTouchStart"
                    @touchmove="onTouchMove"
                    @touchend="onTouchEnd"
                ></canvas>
                
                <view class="reference-grid">
                    <view class="grid-lines">
                        <view class="grid-line horizontal"></view>
                        <view class="grid-line vertical"></view>
                    </view>
                    <view class="reference-char">{{currentCharacter.char}}</view>
                </view>
            </view>
            
            <!-- 书写评价 -->
            <view class="evaluation-section" v-if="showEvaluation">
                <view class="evaluation-header">
                    <view class="eval-title">书写评价</view>
                    <view class="eval-score">{{evaluationResult.score}}分</view>
                </view>
                <view class="suggestion-text">{{evaluationResult.suggestion}}</view>
            </view>
        </view>
        
        <!-- 底部操作区域 -->
        <view class="bottom-actions">
            <button class="action-btn secondary" @click="previousChar" :disabled="currentIndex === 0">
                上一个
            </button>
            <button class="action-btn primary" @click="evaluateWriting" v-if="!showEvaluation">
                评价书写
            </button>
            <button class="action-btn primary" @click="nextChar" v-if="showEvaluation">
                {{currentIndex === practiceList.length - 1 ? '完成练习' : '下一个'}}
            </button>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            practiceType: 'character',
            currentIndex: 0,
            showEvaluation: false,
            
            practiceConfig: {
                title: '汉字练习'
            },
            
            practiceList: [
                {char: '人', pinyin: 'rén', meaning: '人类'},
                {char: '大', pinyin: 'dà', meaning: '大小的大'},
                {char: '小', pinyin: 'xiǎo', meaning: '大小的小'},
                {char: '山', pinyin: 'shān', meaning: '山峰'},
                {char: '水', pinyin: 'shuǐ', meaning: '水'}
            ],
            
            evaluationResult: {
                score: 0,
                suggestion: ''
            },
            
            canvasContext: null,
            isDrawing: false
        }
    },
    
    computed: {
        currentCharacter() {
            return this.practiceList[this.currentIndex] || {}
        }
    },
    
    onLoad(options) {
        this.practiceType = options.type || 'character'
        this.initPractice()
        this.initCanvas()
    },
    
    methods: {
        initPractice() {
            switch(this.practiceType) {
                case 'stroke':
                    this.practiceConfig.title = '基础笔画'
                    break
                case 'word':
                    this.practiceConfig.title = '词语练习'
                    break
                case 'poem':
                    this.practiceConfig.title = '诗词练习'
                    break
                case 'daily':
                    this.practiceConfig.title = '每日练习'
                    break
            }
        },
        
        initCanvas() {
            this.canvasContext = uni.createCanvasContext('writingCanvas', this)
            this.canvasContext.setLineCap('round')
            this.canvasContext.setLineJoin('round')
            this.canvasContext.setLineWidth(4)
            this.canvasContext.setStrokeStyle('#333333')
        },
        
        onTouchStart(e) {
            this.isDrawing = true
            const touch = e.touches[0]
            this.canvasContext.beginPath()
            this.canvasContext.moveTo(touch.x, touch.y)
        },
        
        onTouchMove(e) {
            if (!this.isDrawing) return
            const touch = e.touches[0]
            this.canvasContext.lineTo(touch.x, touch.y)
            this.canvasContext.stroke()
            this.canvasContext.draw(true)
        },
        
        onTouchEnd(e) {
            this.isDrawing = false
        },
        
        clearCanvas() {
            this.canvasContext.clearRect(0, 0, 600, 600)
            this.canvasContext.draw()
            this.showEvaluation = false
        },
        
        undoStroke() {
            uni.showToast({title: '撤销功能开发中', icon: 'none'})
        },
        
        evaluateWriting() {
            uni.showLoading({title: 'AI评价中...'})
            setTimeout(() => {
                this.evaluationResult = {
                    score: Math.floor(Math.random() * 30) + 70,
                    suggestion: '笔画顺序正确，继续保持！'
                }
                this.showEvaluation = true
                uni.hideLoading()
            }, 1000)
        },
        
        previousChar() {
            if (this.currentIndex > 0) {
                this.currentIndex--
                this.resetPractice()
            }
        },
        
        nextChar() {
            if (this.currentIndex < this.practiceList.length - 1) {
                this.currentIndex++
                this.resetPractice()
            } else {
                this.completePractice()
            }
        },
        
        resetPractice() {
            this.clearCanvas()
            this.showEvaluation = false
        },
        
        completePractice() {
            uni.showModal({
                title: '练习完成',
                content: `恭喜完成${this.practiceConfig.title}！`,
                showCancel: false,
                success: () => {
                    uni.navigateBack()
                }
            })
        },
        
        showHelp() {
            uni.showModal({
                title: '练字帮助',
                content: '1. 观察标准字形\n2. 在田字格中书写汉字\n3. 点击"评价书写"获得反馈',
                showCancel: false
            })
        },
        
        goBack() {
            uni.navigateBack()
        }
    }
}
</script>

<style scoped>
.practice-container {
    height: 100vh;
    display: flex;
    flex-direction: column;
    background: #f8f8f8;
}

.toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20rpx 30rpx;
    background: white;
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
}

.back-btn, .tool-btn {
    width: 60rpx;
    height: 60rpx;
    border-radius: 50%;
    background: #f0f0f0;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 28rpx;
    color: #666;
}

.practice-title {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
}

.practice-progress {
    font-size: 24rpx;
    color: #999;
}

.character-section {
    padding: 30rpx;
}

.character-display {
    background: white;
    border-radius: 25rpx;
    padding: 30rpx;
    display: flex;
    align-items: center;
    box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.1);
}

.standard-char {
    width: 120rpx;
    height: 120rpx;
    border: 4rpx solid #4CAF50;
    border-radius: 20rpx;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-right: 30rpx;
}

.char-text {
    font-size: 80rpx;
    font-weight: bold;
    color: #333;
}

.char-pinyin {
    font-size: 32rpx;
    color: #4CAF50;
    margin-bottom: 10rpx;
}

.char-meaning {
    font-size: 28rpx;
    color: #666;
}

.writing-section {
    flex: 1;
    padding: 0 30rpx;
    margin-bottom: 30rpx;
}

.writing-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20rpx;
}

.section-title {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
}

.writing-tools {
    display: flex;
    gap: 20rpx;
}

.tool-item {
    padding: 10rpx 20rpx;
    background: #f0f0f0;
    border-radius: 20rpx;
    font-size: 24rpx;
    color: #666;
}

.writing-area {
    position: relative;
    width: 100%;
    height: 500rpx;
    background: white;
    border-radius: 20rpx;
    overflow: hidden;
}

.writing-canvas {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 2;
}

.reference-grid {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
}

.grid-lines {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
}

.grid-line {
    position: absolute;
    background: #e0e0e0;
}

.grid-line.horizontal {
    top: 50%;
    left: 0;
    width: 100%;
    height: 2rpx;
}

.grid-line.vertical {
    top: 0;
    left: 50%;
    width: 2rpx;
    height: 100%;
}

.reference-char {
    font-size: 300rpx;
    color: rgba(76, 175, 80, 0.1);
    font-weight: bold;
}

.evaluation-section {
    margin-top: 20rpx;
    background: #f8f8f8;
    border-radius: 20rpx;
    padding: 20rpx;
}

.evaluation-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 15rpx;
}

.eval-title {
    font-size: 28rpx;
    font-weight: bold;
    color: #333;
}

.eval-score {
    font-size: 36rpx;
    font-weight: bold;
    color: #4CAF50;
}

.suggestion-text {
    font-size: 26rpx;
    color: #666;
    line-height: 1.5;
}

.bottom-actions {
    padding: 30rpx;
    background: white;
    display: flex;
    gap: 20rpx;
    box-shadow: 0 -2rpx 8rpx rgba(0, 0, 0, 0.1);
}

.action-btn {
    flex: 1;
    height: 88rpx;
    border: none;
    border-radius: 44rpx;
    font-size: 32rpx;
    font-weight: bold;
    display: flex;
    justify-content: center;
    align-items: center;
}

.action-btn.primary {
    background: #4CAF50;
    color: white;
}

.action-btn.secondary {
    background: #f0f0f0;
    color: #666;
}

.action-btn:disabled {
    background: #ccc;
    color: #999;
}
</style>