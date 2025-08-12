export {
    pinControl,
}

class touchControl {
    static startX
    static startY
    static endX
    static endY

    static setStart(x, y) {
        this.startX = x
        this.startY = y
        console.log()
    }
}

class genreControl {
    static listItems = []


    static addItems(list) {
        if(!Array.isArray(list)) return new Error('Arrayオブジェクトが必要です')
        for(let item of list) {
            this.listItems.push(item)
        }
    }
}

class pinControl {
    static pins = {}
    static colors = []
    static ready = false

    static {
        Object.seal(this)
        this.loadData()
    }

    static togglePin(itemId, color) {
        if(!ready) return new Error('ピンカラーが設定されていません')
        if(!this.getPinColors().includes(color)) return -1
        const exist = this.pins[color].findIndex(e => e === itemId)
        if(exist === -1) {
            this.pins[color].push(itemId)
        } else {
            this.pins[color].splice(exist, 1)
        }
        return this.pins[color].length
    }

    static setPinColors(colors) {
        if(!Array.isArray(colors)) return new Error('Arrayオブジェクトが必要です', colors)
        for(let color of colors) {
            this.addPinColor(color)
        }
        return Object.keys(this.pins).length
    }

    static addPinColor(color) {
        if(typeof color !== 'string') return new Error('String型が必要です', color)
        try {
            pins[color] = []
            colors.push(color)
            ready = true
        } catch(e) {
            console.error(e)
        }
    }

    static getPinColors() {
        return Object.keys(this.pins)
    }

    static saveData() {
        localStorage.setItem('tekitoukan', JSON.stringify(this.pins))
    }

    static loadData() {
        const data = JSON.parse(localStorage.getItem('tekitoukan'))
        if(data) {
            for(let key in this.pins) {
                try {
                    for(let e of data.pins[key]) {
                        this.pins[key].push(e)
                    }
                } catch(err) {
                    console.error(err)
                }
            }
        } else {
            console.error('tekitoukan データがありません')
        }
    }
}