import { createSlice } from '@reduxjs/toolkit'

const decksSlice = createSlice({
    name: 'decks',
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
        increaseIndex(state) {
            state.index++
        },
        updateServerOSInfo(state, action) {
            state.ServerOSInfo = action.payload
        },
        updateServerNetworkInfo(state, action) {
            state.ServerNetworkInfo = action.payload
        },
        updateServerCPUUsage(state, action) {
            state.ServerCPUUsage = action.payload
        },
        updateServerMemoryUsage(state, action) {
            state.ServerMemoryUsage = action.payload
        },
        updateServerUptime(state, action) {
            state.ServerUptime = action.payload
        },
        updateServerComputerInfo(state, action) {
            state.ServerComputerInfo = action.payload
        },
        updateVisualcronClientsList(state, action) {
            state.VisualcronClientsList = action.payload
        },
        updateVisualcronClientsCount(state, action) {
            state.VisualcronClientsCount = action.payload
        },
        updateVisualcronVersion(state, action) {
            state.VisualcronVersion = action.payload
        },
        updateVisualcronServerEvents(state, action) {
            state.VisualcronServerEvents = action.payload
        },
        updateVisualcronRunningJobs(state, action) {
            state.VisualcronRunningJobs = action.payload
        },
        updateVisualcronNextRunJob(state, action) {
            state.VisualcronNextRunJob = action.payload
        },
        updateVisualcronJobRuns(state, action) {
            state.VisualcronJobRuns = action.payload
        },
        updateVisualcronJobsRunning(state, action) {
            state.VisualcronJobsRunning = action.payload
        },
        updateVisualcronJobCount(state, action) {
            state.VisualcronJobCount = action.payload
        },
        updateVisualcronJobSuccessRatio(state, action) {
            state.VisualcronJobSuccessRatio = action.payload
        },
        updateVisualcronNextExecution(state, action) {
            state.VisualcronNextExecution = action.payload
        },
        updateVisualcronMFTServers(state, action) {
            state.VisualcronMFTServers = action.payload
        },
        updateVisualcronMFTUsers(state, action) {
            state.VisualcronMFTUsers = action.payload
        },
        updateVisualcronServerHealth(state, action) {
            state.VisualcronServerHealth = action.payload
        },
        updateVisualcronServerHealthChart(state, action) {
            state.VisualcronServerHealthChart = action.payload
        },
        updateVisualcronServerHealthLog(state, action) {
            state.VisualcronServerHealthLog = action.payload
        },
        updateVisualcronROIAmount(state, action) {
            state.VisualcronROIAmount = action.payload
        },
        updateVisualcronROITime(state, action) {
            state.VisualcronROITime = action.payload
        },
        updateVisualcronROIChartAmount(state, action) {
            state.VisualcronROIChartAmount = action.payload
        },
        updateVisualcronROIChartTime(state, action) {
            state.VisualcronROIChartTime = action.payload
        },
        updateVisualcronCPUUsage(state, action) {
            state.VisualcronCPUUsage = action.payload
        },
        updateVisualcronMemoryUsage(state, action) {
            state.VisualcronMemoryUsage = action.payload
        },
        updateVisualcronUptime(state, action) {
            state.VisualcronUptime = action.payload
        },
        updateVisualcronDatabase(state, action) {
            state.VisualcronDatabase = action.payload
        },
        updateVisualcronMessages(state, action) {
            state.VisualcronMessages = action.payload
        },
        updateVisualcronData(state, action) {
            state.VisualcronData = action.payload
        },
        updateVisualcronRoles(state, action) {
            state.VisualcronRoles = action.payload
        },
        updateVisualcronLicense(state, action) {
            state.VisualcronLicense = action.payload
        }
    }
})
export default decksSlice.reducer