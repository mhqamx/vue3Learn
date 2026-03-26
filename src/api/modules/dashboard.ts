/**
 * 仪表盘相关 API（模拟数据）
 */
import type { DashboardStats } from '../types'

function delay<T>(data: T, ms = 300): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms))
}

/** 获取仪表盘统计数据 */
export function getDashboardStatsAPI(): Promise<DashboardStats> {
  return delay({
    userCount: 1024,
    orderCount: 568,
    totalSales: 98750,
    visitCount: 23456,
  })
}
