import type { cpuTemperature, mem, networkInterfaces, networkStats, osInfo } from 'systeminformation'

// systeminformation 6 no longer exports its data types from the package root
// (v5 had the `Systeminformation` namespace), so take them from the return
// types of the functions that produce them.
export type CpuTemperatureData = Awaited<ReturnType<typeof cpuTemperature>>
export type MemData = Awaited<ReturnType<typeof mem>>
export type NetworkInterfaceData = Awaited<ReturnType<typeof networkInterfaces>>[number]
export type NetworkStatsData = Awaited<ReturnType<typeof networkStats>>[number]
export type OsData = Awaited<ReturnType<typeof osInfo>>
