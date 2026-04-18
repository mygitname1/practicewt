// 本地存储工具类
export const StorageUtil = {
    // 设置存储
    set(key, value) {
        try {
            const data = JSON.stringify(value)
            uni.setStorageSync(key, data)
            return true
        } catch (error) {
            console.error('Storage set error:', error)
            return false
        }
    },
    
    // 获取存储
    get(key, defaultValue = null) {
        try {
            const data = uni.getStorageSync(key)
            return data ? JSON.parse(data) : defaultValue
        } catch (error) {
            console.error('Storage get error:', error)
            return defaultValue
        }
    },
    
    // 删除存储
    remove(key) {
        try {
            uni.removeStorageSync(key)
            return true
        } catch (error) {
            console.error('Storage remove error:', error)
            return false
        }
    },
    
    // 清空存储
    clear() {
        try {
            uni.clearStorageSync()
            return true
        } catch (error) {
            console.error('Storage clear error:', error)
            return false
        }
    }
}

// 用户相关工具
export const UserUtil = {
    // 获取用户信息
    getUserInfo() {
        return StorageUtil.get('userInfo', {})
    },
    
    // 设置用户信息
    setUserInfo(userInfo) {
        return StorageUtil.set('userInfo', userInfo)
    },
    
    // 检查登录状态
    isLoggedIn() {
        return !!StorageUtil.get('isLoggedIn', false)
    },
    
    // 登出
    logout() {
        StorageUtil.remove('isLoggedIn')
        StorageUtil.remove('userInfo')
        StorageUtil.remove('rememberedLogin')
    }
}

// 练字数据工具
export const PracticeUtil = {
    // 获取今日练字数据
    getTodayData() {
        const today = new Date().toDateString()
        const allData = StorageUtil.get('dailyPracticeData', {})
        return allData[today] || {
            practiceTime: 0,
            charactersCount: 0,
            sessions: []
        }
    },
    
    // 保存今日练字数据
    saveTodayData(data) {
        const today = new Date().toDateString()
        const allData = StorageUtil.get('dailyPracticeData', {})
        allData[today] = data
        return StorageUtil.set('dailyPracticeData', allData)
    },
    
    // 获取练字历史
    getPracticeHistory() {
        return StorageUtil.get('practiceHistory', [])
    },
    
    // 添加练字记录
    addPracticeRecord(record) {
        const history = this.getPracticeHistory()
        history.push({
            ...record,
            timestamp: new Date().toISOString()
        })
        return StorageUtil.set('practiceHistory', history)
    },
    
    // 获取练字统计
    getPracticeStats() {
        const history = this.getPracticeHistory()
        const totalSessions = history.length
        const totalTime = history.reduce((sum, record) => sum + (record.duration || 0), 0)
        const totalCharacters = history.reduce((sum, record) => sum + (record.charactersCount || 0), 0)
        
        return {
            totalSessions,
            totalTime,
            totalCharacters,
            averageScore: totalSessions > 0 ? 
                history.reduce((sum, record) => sum + (record.score || 0), 0) / totalSessions : 0
        }
    }
}

// 日期工具
export const DateUtil = {
    // 格式化日期
    formatDate(date, format = 'YYYY-MM-DD') {
        const d = new Date(date)
        const year = d.getFullYear()
        const month = String(d.getMonth() + 1).padStart(2, '0')
        const day = String(d.getDate()).padStart(2, '0')
        
        return format
            .replace('YYYY', year)
            .replace('MM', month)
            .replace('DD', day)
    },
    
    // 获取今天是否已签到
    isSignedToday() {
        const today = new Date().toDateString()
        const lastSignIn = StorageUtil.get('lastSignIn', '')
        return lastSignIn === today
    },
    
    // 签到
    signIn() {
        const today = new Date().toDateString()
        StorageUtil.set('lastSignIn', today)
        
        // 更新连续签到天数
        const streak = StorageUtil.get('signInStreak', 0)
        StorageUtil.set('signInStreak', streak + 1)
        
        return true
    },
    
    // 获取连续签到天数
    getSignInStreak() {
        return StorageUtil.get('signInStreak', 0)
    }
}

// 字符练习数据
export const CharacterData = {
    // 基础笔画
    basicStrokes: [
        {char: '一', pinyin: 'héng', meaning: '横画', difficulty: 1},
        {char: '丨', pinyin: 'shù', meaning: '竖画', difficulty: 1},
        {char: '丿', pinyin: 'piě', meaning: '撇画', difficulty: 1},
        {char: '丶', pinyin: 'diǎn', meaning: '点画', difficulty: 1},
        {char: '乙', pinyin: 'zhé', meaning: '折画', difficulty: 1}
    ],
    
    // 简单汉字
    simpleCharacters: [
        {char: '人', pinyin: 'rén', meaning: '人类', difficulty: 1},
        {char: '大', pinyin: 'dà', meaning: '大小的大', difficulty: 1},
        {char: '小', pinyin: 'xiǎo', meaning: '大小的小', difficulty: 1},
        {char: '上', pinyin: 'shàng', meaning: '上下的上', difficulty: 1},
        {char: '下', pinyin: 'xià', meaning: '上下的下', difficulty: 1},
        {char: '山', pinyin: 'shān', meaning: '山峰', difficulty: 2},
        {char: '水', pinyin: 'shuǐ', meaning: '水', difficulty: 2},
        {char: '火', pinyin: 'huǒ', meaning: '火焰', difficulty: 2},
        {char: '土', pinyin: 'tǔ', meaning: '土地', difficulty: 2},
        {char: '木', pinyin: 'mù', meaning: '木头', difficulty: 2}
    ],
    
    // 常用词语
    commonWords: [
        {char: '学习', pinyin: 'xué xí', meaning: '学习知识', difficulty: 3},
        {char: '练字', pinyin: 'liàn zì', meaning: '练习写字', difficulty: 3},
        {char: '书法', pinyin: 'shū fǎ', meaning: '书法艺术', difficulty: 3},
        {char: '汉字', pinyin: 'hàn zì', meaning: '汉语文字', difficulty: 3},
        {char: '文化', pinyin: 'wén huà', meaning: '文化传统', difficulty: 3}
    ],
    
    // 根据类型获取练习内容
    getPracticeContent(type, level = 1) {
        switch(type) {
            case 'stroke':
                return this.basicStrokes
            case 'character':
                return this.simpleCharacters.filter(item => item.difficulty <= level)
            case 'word':
                return this.commonWords.filter(item => item.difficulty <= level)
            default:
                return this.simpleCharacters
        }
    },
    
    // 获取每日推荐
    getDailyRecommendation() {
        const allChars = [...this.simpleCharacters, ...this.commonWords]
        const randomIndex = Math.floor(Math.random() * allChars.length)
        return allChars.slice(randomIndex, randomIndex + 3)
    }
}