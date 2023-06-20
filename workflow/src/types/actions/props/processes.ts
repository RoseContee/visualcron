interface IProcessesStartProcessProps {
    displayName?: string
    fileName?: string
    arguments?: string
    [key: string]: any
}

interface IProcessesCloseProcessProps {
    displayName?: string
    processName?: string
    [key: string]: any
}


export {
    type IProcessesStartProcessProps, type IProcessesCloseProcessProps
}