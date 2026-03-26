/**
 * 【知识点 9: Axios 网络请求封装】
 *
 * Axios 是最流行的 HTTP 请求库
 * 这里演示：创建实例、请求拦截器、响应拦截器、统一错误处理
 */
import axios from 'axios'
import type { AxiosInstance, AxiosRequestConfig, InternalAxiosRequestConfig, AxiosResponse } from 'axios'
import { ElMessage } from 'element-plus'
import type { ApiResponse } from './types'

// ===== 1. 创建 Axios 实例 =====
const service: AxiosInstance = axios.create({
  // 从环境变量读取 baseURL（知识点 19）
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000, // 请求超时时间：10秒
  headers: {
    'Content-Type': 'application/json',
  },
})

// ===== 2. 请求拦截器 =====
// 在请求发送之前做一些处理，比如注入 token
service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 从 localStorage 获取 token（不直接引用 store 避免循环依赖）
    const token = localStorage.getItem('token')
    if (token) {
      // 在请求头中携带 token
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    console.error('[请求拦截器] 请求错误:', error)
    return Promise.reject(error)
  }
)

// ===== 3. 响应拦截器 =====
// 在收到响应后统一处理
service.interceptors.response.use(
  (response: AxiosResponse<ApiResponse>) => {
    const { data } = response

    // 根据业务状态码判断请求是否成功
    if (data.code === 200) {
      return data.data // 直接返回业务数据
    }

    // 业务错误提示
    ElMessage.error(data.message || '请求失败')
    return Promise.reject(new Error(data.message || '请求失败'))
  },
  (error) => {
    // HTTP 状态码错误处理
    const status = error.response?.status

    switch (status) {
      case 401:
        ElMessage.error('登录已过期，请重新登录')
        // 清除 token 并跳转到登录页
        localStorage.removeItem('token')
        window.location.href = '/login'
        break
      case 403:
        ElMessage.error('没有权限访问')
        break
      case 404:
        ElMessage.error('请求的资源不存在')
        break
      case 500:
        ElMessage.error('服务器内部错误')
        break
      default:
        ElMessage.error(error.message || '网络错误')
    }

    return Promise.reject(error)
  }
)

// ===== 4. 封装请求方法 =====
// 提供类型安全的请求方法
const request = {
  get<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    return service.get(url, config) as Promise<T>
  },

  post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    return service.post(url, data, config) as Promise<T>
  },

  put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    return service.put(url, data, config) as Promise<T>
  },

  delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    return service.delete(url, config) as Promise<T>
  },
}

export default request
