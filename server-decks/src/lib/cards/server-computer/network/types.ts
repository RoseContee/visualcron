import Card from '../../base'


interface IServerNetworkInfoData {
    address: string,
    domain: string
}

class ServerNetworkInfo extends Card {
    data: IServerNetworkInfoData
    constructor(index: number) {
        super(index)
        this.title = 'Network info'
        this.data = {
            address: '',
            domain: ''
        }
    }
}


export { ServerNetworkInfo }
export { type IServerNetworkInfoData }