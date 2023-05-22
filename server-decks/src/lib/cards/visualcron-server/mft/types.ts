import Base from '../../base'


type IVisualcronMFTServersData = Array<{
    server: string,
    ports: string,
    type: string,
    state: string,
    connections: string,
    status: string
}>

class VisualcronMFTServers extends Base {
    data: IVisualcronMFTServersData
    constructor(index: number) {
        super(index)
        this.title = 'Number of MFT Servers'
        this.height = 90
        this.data = []
    }
}


type IVisualcronMFTUsersData = Array<{
    email: string,
    username: string,
    name: string,
    lastAccess: string
}>

class VisualcronMFTUsers extends Base {
    data: IVisualcronMFTUsersData
    constructor(index: number) {
        super(index)
        this.title = 'Number of Connnected users'
        this.height = 90
        this.data = []
    }
}


export {
    VisualcronMFTServers, VisualcronMFTUsers
}
export {
    type IVisualcronMFTServersData, type IVisualcronMFTUsersData
}