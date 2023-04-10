import Base from '../../base'


interface IServerOSInfoData {
    os: string,
    installed_at: string
}

class ServerOSInfo extends Base {
    data: IServerOSInfoData
    constructor(index: number) {
        super(index)
        this.title = 'Operating system info'
        this.data = {
            os: '',
            installed_at: ''
        }
    }
}


export { ServerOSInfo }
export { type IServerOSInfoData }