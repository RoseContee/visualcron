import Base from '../base'


type IVisualcronCPUUsageData = number

class VisualcronCPUUsage extends Base {
    data: IVisualcronCPUUsageData
    constructor() {
        super()
        this.title = 'Visualcron CPU usage'
        this.data = 0
    }
}


interface IVisualcronMemoryUsageData {
    used: number,
    total: number
}

class VisualcronMemoryUsage extends Base {
    data: IVisualcronMemoryUsageData
    constructor() {
        super()
        this.title = 'Visualcron memory usage'
        this.data = {
            used: 0,
            total: 0
        }
    }
}


type IVisualcronUptimeData = string

class VisualcronUptime extends Base {
    data: IVisualcronUptimeData
    constructor() {
        super()
        this.title = 'Visualcron uptime'
        this.data = ''
    }
}


interface IVisualcronDatabaseData {
    insert: {second: number, minute: number, hour: number, day: number},
    select: {second: number, minute: number, hour: number, day: number},
    update: {second: number, minute: number, hour: number, day: number},
    delete: {second: number, minute: number, hour: number, day: number}
}

class VisualcronDatabase extends Base {
    data: IVisualcronDatabaseData
    constructor() {
        super()
        this.title = 'Database statistics'
        this.data = {
            insert: { second: 0, minute: 0, hour: 0, day: 0 },
            select: { second: 0, minute: 0, hour: 0, day: 0 },
            update: { second: 0, minute: 0, hour: 0, day: 0 },
            delete: { second: 0, minute: 0, hour: 0, day: 0 }
        }
    }
}


interface IVisualcronMessagesData {
    sent: {month: number, day: number, hour: number, minute: number, second: number},
    received: {month: number, day: number, hour: number, minute: number, second: number}
}

class VisualcronMessages extends Base {
    data: IVisualcronMessagesData
    constructor() {
        super()
        this.title = 'Message sent/received'
        this.data = {
            sent: { month: 0, day: 0, hour: 0, minute: 0, second: 0 },
            received: { month: 0, day: 0, hour: 0, minute: 0, second: 0 }
        }
    }
}


interface IVisualcronDataData {
    sent: {month: number, day: number, hour: number, minute: number, second: number},
    received: {month: number, day: number, hour: number, minute: number, second: number}
}

class VisualcronData extends Base {
    data: IVisualcronDataData
    constructor() {
        super()
        this.title = 'Data sent/received'
        this.data = {
            sent: { month: 0, day: 0, hour: 0, minute: 0, second: 0 },
            received: { month: 0, day: 0, hour: 0, minute: 0, second: 0 }
        }
    }
}


type IVisualcronRolesData = Array<string>

class VisualcronRoles extends Base {
    data: IVisualcronRolesData
    constructor() {
        super()
        this.title = 'Roles'
        this.data = []
    }
}


interface IVisualcronLicenseData {
    product: string,
    status: string,
    code: string,
    expires: string
}

class VisualcronLicense extends Base {
    data: IVisualcronLicenseData
    constructor() {
        super()
        this.title = 'Server license'
        this.data = {
            product: '',
            status: '',
            code: '',
            expires: ''
        }
    }
}


export {
    VisualcronCPUUsage, VisualcronMemoryUsage, VisualcronUptime,
    VisualcronDatabase, VisualcronMessages, VisualcronData,
    VisualcronRoles, VisualcronLicense
}
export {
    type IVisualcronCPUUsageData, type IVisualcronMemoryUsageData,
    type IVisualcronUptimeData, type IVisualcronDatabaseData,
    type IVisualcronMessagesData, type IVisualcronDataData,
    type IVisualcronRolesData, type IVisualcronLicenseData
}