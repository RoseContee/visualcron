import Base from '../base'


type IServerCPUUsageData = number

class ServerCPUUsage extends Base {
    data: IServerCPUUsageData
    constructor() {
        super()
        this.title = 'Operating system CPU usage'
        this.data = 0
    }
}


interface IServerMemoryUsageData {
    used: number,
    total: number
}

class ServerMemoryUsage extends Base {
    data: IServerMemoryUsageData
    constructor() {
        super()
        this.title = 'Computer memory usage'
        this.data = {
            used: 0,
            total: 0
        }
    }
}


type IServerUptimeData = string

class ServerUptime extends Base {
    data: IServerUptimeData
    constructor() {
        super()
        this.title = 'Operating system uptime'
        this.data = ''
    }
}


interface IServerComputerInfoData {
    processor: string,
    ram: string
}

class ServerComputerInfo extends Base {
    data: IServerComputerInfoData
    constructor() {
        super()
        this.title = 'Computer info'
        this.data = {
            processor: '',
            ram: ''
        }
    }
}


export {
    ServerCPUUsage, ServerMemoryUsage,
    ServerUptime, ServerComputerInfo
}
export {
    type IServerCPUUsageData, type IServerMemoryUsageData,
    type IServerUptimeData, type IServerComputerInfoData
}