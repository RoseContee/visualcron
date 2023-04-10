import Base from '../../base'


type IVisualcronClientsListData = Array<{
    type: string,
    userName: string,
    windowsUser: string,
    sid: string,
    date: string,
    address: string
}>

class VisualcronClientsList extends Base {
    data: IVisualcronClientsListData
    constructor(index: number) {
        super(index)
        this.title = 'Client connections'
        this.height = 90
        this.data = []
    }
}


interface IVisualcronClientsCountData {
    clients: number,
    users: number
}

class VisualcronClientsCount extends Base {
    data: IVisualcronClientsCountData
    constructor(index: number) {
        super(index)
        this.title = 'Client connections'
        this.data = {
            clients: 0,
            users: 0
        }
    }
}


export {
    VisualcronClientsList, VisualcronClientsCount
}
export {
    type IVisualcronClientsListData, type IVisualcronClientsCountData
}