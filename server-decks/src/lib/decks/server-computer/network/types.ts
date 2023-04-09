import Base from '../../base'


interface IServerNetworkInfoData {
    address: string,
    domain: string
}

class ServerNetworkInfo extends Base {
    data: IServerNetworkInfoData
    constructor() {
        super()
        this.title = 'Network info'
        this.data = {
            address: '',
            domain: ''
        }
    }
}


export { ServerNetworkInfo }
export { type IServerNetworkInfoData }