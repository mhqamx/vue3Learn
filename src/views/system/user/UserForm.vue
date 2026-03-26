<!--
  用户表单弹窗组件
  【知识点 2: v-model 双向绑定】表单字段双向绑定
  【知识点 3: 响应式数据】reactive 管理表单状态
  【知识点 5: defineProps / defineEmits】组件通信
  【知识点 10: Element Plus】el-dialog / el-form 表单验证
-->
<template>
  <!-- el-dialog 弹窗 -->
  <el-dialog
    :model-value="visible"
    :title="isEdit ? '编辑用户' : '新增用户'"
    width="500px"
    @close="handleClose"
  >
    <!-- 表单 -->
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="80px"
    >
      <!-- 姓名 - v-model 双向绑定 -->
      <el-form-item label="姓名" prop="name">
        <el-input v-model="formData.name" placeholder="请输入姓名" />
      </el-form-item>

      <!-- 邮箱 -->
      <el-form-item label="邮箱" prop="email">
        <el-input v-model="formData.email" placeholder="请输入邮箱" />
      </el-form-item>

      <!-- 手机号 -->
      <el-form-item label="手机号" prop="phone">
        <el-input v-model="formData.phone" placeholder="请输入手机号" />
      </el-form-item>

      <!-- 角色 -->
      <el-form-item label="角色" prop="role">
        <el-select v-model="formData.role" placeholder="请选择角色" style="width: 100%;">
          <el-option label="管理员" value="admin" />
          <el-option label="编辑者" value="editor" />
          <el-option label="查看者" value="viewer" />
        </el-select>
      </el-form-item>

      <!-- 状态 -->
      <el-form-item label="状态" prop="status">
        <el-radio-group v-model="formData.status">
          <el-radio :value="1">启用</el-radio>
          <el-radio :value="0">禁用</el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>

    <!-- 底部按钮 -->
    <template #footer>
      <el-button @click="handleClose">取消</el-button>
      <el-button type="primary" :loading="loading" @click="handleSubmit">
        确定
      </el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
/**
 * 用户表单弹窗
 * - defineProps 接收父组件传入的 visible 和 editData
 * - defineEmits 向父组件发送 update:visible 和 saved 事件
 * - watch 监听 editData 变化，填充表单
 */
import { reactive, ref, watch, computed } from 'vue'
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import { createUserAPI, updateUserAPI } from '@/api/modules/user'
import { useLoading } from '@/composables/useLoading'
import type { UserItem } from '@/api/types'

// ===== defineProps：定义组件接收的属性 =====
const props = defineProps<{
  /** 弹窗是否可见 */
  visible: boolean
  /** 编辑的用户数据，为 null 表示新增 */
  editData: UserItem | null
}>()

// ===== defineEmits：定义组件发出的事件 =====
const emit = defineEmits<{
  /** 更新弹窗可见状态（支持 v-model:visible） */
  (e: 'update:visible', value: boolean): void
  /** 保存成功后通知父组件刷新列表 */
  (e: 'saved'): void
}>()

// ===== 计算属性：判断是编辑还是新增 =====
const isEdit = computed(() => !!props.editData)

// ===== loading 状态 =====
const { loading, withLoading } = useLoading()

// ===== 表单引用 =====
const formRef = ref<FormInstance>()

// ===== 表单数据 =====
const formData = reactive({
  name: '',
  email: '',
  phone: '',
  role: 'viewer' as string,
  status: 1 as 0 | 1,
})

// ===== 表单验证规则 =====
const formRules: FormRules = {
  name: [
    { required: true, message: '请输入姓名', trigger: 'blur' },
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' },
  ],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
  ],
  role: [
    { required: true, message: '请选择角色', trigger: 'change' },
  ],
}

// ===== 监听 editData 变化，填充/重置表单 =====
watch(
  () => props.editData,
  (newVal) => {
    if (newVal) {
      // 编辑模式：用传入的数据填充表单
      formData.name = newVal.name
      formData.email = newVal.email
      formData.phone = newVal.phone
      formData.role = newVal.role
      formData.status = newVal.status
    } else {
      // 新增模式：重置表单
      resetForm()
    }
  },
  { immediate: true }
)

// ===== 重置表单 =====
function resetForm() {
  formData.name = ''
  formData.email = ''
  formData.phone = ''
  formData.role = 'viewer'
  formData.status = 1
  // 清除验证状态
  formRef.value?.resetFields()
}

// ===== 关闭弹窗 =====
function handleClose() {
  emit('update:visible', false)
  resetForm()
}

// ===== 提交表单 =====
async function handleSubmit() {
  // 表单验证
  const valid = await formRef.value?.validate().catch(() => false)
  if (!valid) return

  await withLoading(async () => {
    try {
      if (isEdit.value && props.editData) {
        // 编辑模式：调用更新 API
        await updateUserAPI(props.editData.id, { ...formData })
        ElMessage.success('更新成功')
      } else {
        // 新增模式：调用创建 API
        await createUserAPI({ ...formData })
        ElMessage.success('创建成功')
      }
      // 通知父组件保存成功
      emit('saved')
      handleClose()
    } catch (error: any) {
      ElMessage.error(error.message || '操作失败')
    }
  })
}
</script>
