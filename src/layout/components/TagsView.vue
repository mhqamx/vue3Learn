<!--
  【知识点 15: 动态组件 & keep-alive】
  【知识点 3: watch 监听路由变化】

  标签页导航：记录访问过的页面，支持快速切换和关闭
  配合 keep-alive 缓存已访问的页面组件
-->
<template>
  <div class="tags-view">
    <el-scrollbar>
      <div class="tags-container">
        <router-link
          v-for="tag in visitedTags"
          :key="tag.path"
          :to="tag.path"
          class="tag-item"
          :class="{ active: isActive(tag) }"
        >
          {{ tag.title }}
          <el-icon
            v-if="visitedTags.length > 1"
            class="tag-close"
            @click.prevent.stop="closeTag(tag)"
          >
            <Close />
          </el-icon>
        </router-link>
      </div>
    </el-scrollbar>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

interface TagItem {
  path: string
  title: string
  name?: string
}

const route = useRoute()
const router = useRouter()

const visitedTags = ref<TagItem[]>([
  { path: '/dashboard', title: '仪表盘', name: 'Dashboard' },
])

// 【知识点 3: watch】监听路由变化，自动添加标签
watch(
  () => route.path,
  (newPath) => {
    if (route.meta.title) {
      addTag({
        path: newPath,
        title: route.meta.title as string,
        name: route.name as string,
      })
    }
  },
  { immediate: true }
)

function addTag(tag: TagItem) {
  if (!visitedTags.value.some((t) => t.path === tag.path)) {
    visitedTags.value.push(tag)
  }
}

function isActive(tag: TagItem): boolean {
  return tag.path === route.path
}

function closeTag(tag: TagItem) {
  const index = visitedTags.value.findIndex((t) => t.path === tag.path)
  if (index > -1) {
    visitedTags.value.splice(index, 1)
    // 如果关闭的是当前标签，跳转到最后一个标签
    if (isActive(tag) && visitedTags.value.length > 0) {
      router.push(visitedTags.value[visitedTags.value.length - 1].path)
    }
  }
}
</script>

<style scoped lang="scss">
.tags-view {
  height: 34px;
  border-bottom: 1px solid #d8dce5;
  background: #fff;
}

.tags-container {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  height: 34px;
}

.tag-item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 10px;
  font-size: 12px;
  color: #495060;
  background: #fff;
  border: 1px solid #d8dce5;
  border-radius: 3px;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;

  &.active {
    background-color: #409eff;
    color: #fff;
    border-color: #409eff;
  }

  .tag-close {
    font-size: 12px;
    border-radius: 50%;

    &:hover {
      background-color: rgba(0, 0, 0, 0.15);
    }
  }
}
</style>
