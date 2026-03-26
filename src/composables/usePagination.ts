/**
 * 【知识点 11: Composables - 分页逻辑复用】
 *
 * 将分页相关的状态和方法封装为可复用的组合式函数
 * 适用于所有列表页面
 */
import { ref, reactive } from 'vue'

interface PaginationOptions {
  defaultPage?: number
  defaultPageSize?: number
  pageSizes?: number[]
}

export function usePagination(options: PaginationOptions = {}) {
  const {
    defaultPage = 1,
    defaultPageSize = 10,
    pageSizes = [10, 20, 50, 100],
  } = options

  const currentPage = ref(defaultPage)
  const pageSize = ref(defaultPageSize)
  const total = ref(0)

  // 分页配置（传递给 el-pagination）
  const paginationProps = reactive({
    currentPage,
    pageSize,
    total,
    pageSizes,
    layout: 'total, sizes, prev, pager, next, jumper',
  })

  /** 页码改变 */
  function handleCurrentChange(page: number) {
    currentPage.value = page
  }

  /** 每页数量改变 */
  function handleSizeChange(size: number) {
    pageSize.value = size
    currentPage.value = 1 // 切换每页数量时重置到第一页
  }

  /** 设置总数 */
  function setTotal(value: number) {
    total.value = value
  }

  /** 重置分页 */
  function resetPagination() {
    currentPage.value = defaultPage
    pageSize.value = defaultPageSize
    total.value = 0
  }

  return {
    currentPage,
    pageSize,
    total,
    paginationProps,
    handleCurrentChange,
    handleSizeChange,
    setTotal,
    resetPagination,
  }
}
