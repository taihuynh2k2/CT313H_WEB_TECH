<template>
  <div class="task-item">
    <span>{{ task.title }}</span>
    <button @click="$emit('delete', task.id)">Xóa</button>
  </div>
</template>

<script>
export default {
  name: 'TaskItem',
  props: {
    task: {
      type: Object,
      required: true,
    },
  },
};
</script>