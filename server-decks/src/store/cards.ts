import { createSlice } from '@reduxjs/toolkit'

const Slice = createSlice({
    name: 'cards',
    initialState: {
        index: 0,
        ServerOSInfo: {
            os: '',
            installed_at: ''
        },
        ServerNetworkInfo: {
            address: '',
            domain: ''
        },
        ServerCPUUsage: 0,
        ServerMemoryUsage: {
            used: 0,
            total: 0
        },
        ServerUptime: '',
        ServerComputerInfo: {
            processor: '',
            ram: ''
        },
        VisualcronClientsList: [],
        VisualcronClientsCount: {
            clients: 0,
            users: 0
        },
        VisualcronVersion: {
            version: '',
            date: ''
        },
        VisualcronServerEvents: [],
        VisualcronRunningJobs: {
            running: 0,
            total: 0
        },
        VisualcronNextRunJob: [],
        VisualcronJobRuns: [],
        VisualcronJobsRunning: {
            running: 0,
            total: 0
        },
        VisualcronJobCount: 0,
        VisualcronJobSuccessRatio: [],
        VisualcronNextExecution: [],
        VisualcronMFTServers: [],
        VisualcronMFTUsers: [],
        VisualcronServerHealth: 0,
        VisualcronServerHealthChart: [],
        VisualcronServerHealthLog: [],
        VisualcronROIAmount: 0,
        VisualcronROITime: 0,
        VisualcronROIChartAmount: null,
        VisualcronROIChartTime: null,
        VisualcronCPUUsage: 0,
        VisualcronMemoryUsage: {
            used: 0,
            total: 0
        },
        VisualcronUptime: '',
        VisualcronDatabase: {
            insert: { second: 0, minute: 0, hour: 0, day: 0 },
            select: { second: 0, minute: 0, hour: 0, day: 0 },
            update: { second: 0, minute: 0, hour: 0, day: 0 },
            delete: { second: 0, minute: 0, hour: 0, day: 0 }
        },
        VisualcronMessages: {
            sent: { month: 0, day: 0, hour: 0, minute: 0, second: 0 },
            received: { month: 0, day: 0, hour: 0, minute: 0, second: 0 }
        },
        VisualcronData: {
            sent: { month: 0, day: 0, hour: 0, minute: 0, second: 0 },
            received: { month: 0, day: 0, hour: 0, minute: 0, second: 0 }
        },
        VisualcronRoles: [],
        VisualcronLicense: {
            product: '',
            status: '',
            code: '',
            expires: ''
        }
    },
    reducers: {
        IncreaseIndex(state) {
            state.index++
        },
        UpdateServerOSInfo(state, action) {
            state.ServerOSInfo = action.payload
        },
        UpdateServerNetworkInfo(state, action) {
            state.ServerNetworkInfo = action.payload
        },
        UpdateServerCPUUsage(state, action) {
            state.ServerCPUUsage = action.payload
        },
        UpdateServerMemoryUsage(state, action) {
            state.ServerMemoryUsage = action.payload
        },
        UpdateServerUptime(state, action) {
            state.ServerUptime = action.payload
        },
        UpdateServerComputerInfo(state, action) {
            state.ServerComputerInfo = action.payload
        },
        UpdateVisualcronClientsList(state, action) {
            state.VisualcronClientsList = action.payload
        },
        UpdateVisualcronClientsCount(state, action) {
            state.VisualcronClientsCount = action.payload
        },
        UpdateVisualcronVersion(state, action) {
            state.VisualcronVersion = action.payload
        },
        UpdateVisualcronServerEvents(state, action) {
            state.VisualcronServerEvents = action.payload
        },
        UpdateVisualcronRunningJobs(state, action) {
            state.VisualcronRunningJobs = action.payload
        },
        UpdateVisualcronNextRunJob(state, action) {
            state.VisualcronNextRunJob = action.payload
        },
        UpdateVisualcronJobRuns(state, action) {
            state.VisualcronJobRuns = action.payload
        },
        UpdateVisualcronJobsRunning(state, action) {
            state.VisualcronJobsRunning = action.payload
        },
        UpdateVisualcronJobCount(state, action) {
            state.VisualcronJobCount = action.payload
        },
        UpdateVisualcronJobSuccessRatio(state, action) {
            state.VisualcronJobSuccessRatio = action.payload
        },
        UpdateVisualcronNextExecution(state, action) {
            state.VisualcronNextExecution = action.payload
        },
        UpdateVisualcronMFTServers(state, action) {
            state.VisualcronMFTServers = action.payload
        },
        UpdateVisualcronMFTUsers(state, action) {
            state.VisualcronMFTUsers = action.payload
        },
        UpdateVisualcronServerHealth(state, action) {
            state.VisualcronServerHealth = action.payload
        },
        UpdateVisualcronServerHealthChart(state, action) {
            state.VisualcronServerHealthChart = action.payload
        },
        UpdateVisualcronServerHealthLog(state, action) {
            state.VisualcronServerHealthLog = action.payload
        },
        UpdateVisualcronROIAmount(state, action) {
            state.VisualcronROIAmount = action.payload
        },
        UpdateVisualcronROITime(state, action) {
            state.VisualcronROITime = action.payload
        },
        UpdateVisualcronROIChartAmount(state, action) {
            state.VisualcronROIChartAmount = action.payload
        },
        UpdateVisualcronROIChartTime(state, action) {
            state.VisualcronROIChartTime = action.payload
        },
        UpdateVisualcronCPUUsage(state, action) {
            state.VisualcronCPUUsage = action.payload
        },
        UpdateVisualcronMemoryUsage(state, action) {
            state.VisualcronMemoryUsage = action.payload
        },
        UpdateVisualcronUptime(state, action) {
            state.VisualcronUptime = action.payload
        },
        UpdateVisualcronDatabase(state, action) {
            state.VisualcronDatabase = action.payload
        },
        UpdateVisualcronMessages(state, action) {
            state.VisualcronMessages = action.payload
        },
        UpdateVisualcronData(state, action) {
            state.VisualcronData = action.payload
        },
        UpdateVisualcronRoles(state, action) {
            state.VisualcronRoles = action.payload
        },
        UpdateVisualcronLicense(state, action) {
            state.VisualcronLicense = action.payload
        }
    }
})
export default Slice.reducer