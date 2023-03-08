class Base {
    constructor() {
    }
}
class If extends Base {
    constructor() {
        super()
        this.leftOp = this.operator = this.rightOp = null
        this.type = null
        this.then = new Sequence()
        this.else = new Sequence()
    }
}
class Switch extends Base {
    constructor() {
        super()
        this.expression = null
        this.cases = []
        this.default = new Sequence()
    }
    AddNewCase(value) {
        this.cases.push({
            value: value,
            activity: new Sequence()
        })
    }
}
class TryCatch extends Base {
    constructor() {
        super()
        this.try = null
        this.catches = []
        this.finally = new Sequence()
    }
    AddNewCatch(exception) {
        this.catches.push({
            exception: exception,
            activity: new Sequence()
        })
    }
}
class Rethrow extends Base {
    constructor() {
        super()
    }
}
class Throw extends Base {
    constructor() {
        super()
    }
}
class While extends Base {
    constructor() {
        super()
        this.leftOp = this.operator = this.rightOp = null
        this.type = null
        this.body = new Sequence()
    }
}
class DoWhile extends Base {
    constructor() {
        super()
        this.leftOp = this.operator = this.rightOp = null
        this.type = null
        this.body = new Sequence()
    }
}
class For extends Base {
    constructor() {
        super()
        this.init = this.to = this.step = null
        this.body = new Sequence()
    }
}
class ForEach extends Base {
    constructor() {
        super()
        this.x = null
        this.column = 0
        this.fieldSeparator = 'Tab'
        this.textQualifier = null
        this.lineBreak = 'CrLf'
        this.startRow = 1
        this.body = new Sequence()
    }
}
class Flow extends Base {
    constructor() {
        super()
        this.activities = []
    }
}
class Label extends Base {
    constructor(name = null) {
        super()
        this.name = name
    }
}
class GoTo extends Base {
    constructor() {
        super()
        this.label = null
    }
}
class EndLoop extends Base {
    constructor() {
        super()
    }
}
class ContinueLoop extends Base {
    constructor() {
        super()
    }
}
class Assign extends Base {
    constructor() {
        super()
        this.var = null
        this.value = null
    }
}
class Sequence extends Base {
    constructor() {
        super()
        this.activities = []
    }
}
class Wait extends Base {
    constructor() {
        super()
        this.hours = this.minutes = this.seconds = this.milliseconds = 0
    }
}

export default {
    If, Switch,
    TryCatch, Rethrow, Throw,
    While, DoWhile, For, ForEach, Flow, Label, GoTo, EndLoop, ContinueLoop,
    Assign, Sequence, Wait,
}