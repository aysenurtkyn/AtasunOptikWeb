<template>
  <a :href="to" class="icon-link">
    <i :class="icon"></i>
  </a>
</template>

<script setup>
defineProps({
  to: { type: String, default: "#" },
  icon: { type: String, required: true }
});
</script>
