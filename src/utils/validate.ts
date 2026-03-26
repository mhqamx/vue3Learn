/**
 * 表单验证规则工具
 */

/** 手机号验证 */
export function isPhone(value: string): boolean {
  return /^1[3-9]\d{9}$/.test(value)
}

/** 邮箱验证 */
export function isEmail(value: string): boolean {
  return /^[\w.-]+@[\w.-]+\.\w+$/.test(value)
}

/** Element Plus 表单验证规则快捷创建 */
export const rules = {
  required: (message: string) => ({ required: true, message, trigger: 'blur' as const }),
  phone: {
    validator: (_rule: any, value: string, callback: any) => {
      if (value && !isPhone(value)) {
        callback(new Error('请输入正确的手机号'))
      } else {
        callback()
      }
    },
    trigger: 'blur' as const,
  },
  email: {
    validator: (_rule: any, value: string, callback: any) => {
      if (value && !isEmail(value)) {
        callback(new Error('请输入正确的邮箱'))
      } else {
        callback()
      }
    },
    trigger: 'blur' as const,
  },
}
