<script setup lang="ts">
import type {Editor} from "@halo-dev/richtext-editor";
import { computed, type Component } from "vue";
import TimelineExtension from "@/editor/timelin-edited";

const props = defineProps<{
  editor: Editor;
  isActive: ({ editor }: { editor: Editor }) => boolean;
  visible?: ({ editor }: { editor: Editor }) => boolean;
  icon?: Component;
  title?: string;
  action?: ({ editor }: { editor: Editor }) => void;
}>();

const groupName = computed({
  get: () => {
    return props.editor.getAttributes(TimelineExtension.name).groupName || '';
  },
  set: (groupName: string) => {
    props.editor.chain().updateAttributes(TimelineExtension.name, { groupName: groupName }).run();
  },
});

</script>

<template>
  <input
    v-model.lazy="groupName"
    data-timeline-ui
    placeholder="输入分组名称，按回车确认"
    class=":uno: bg-surface-subtle rounded-md hover:bg-surface-hover block px-2 w-full py-1.5 text-sm text-foreground border border-input focus:ring-ring focus:border-primary focus:outline-none"
  />
</template>
