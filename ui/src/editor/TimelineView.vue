<script lang="ts" setup>
import type {NodeViewProps} from "@halo-dev/richtext-editor";
import { NodeViewWrapper } from "@halo-dev/richtext-editor";
import '@xhhaocom/timeline-view';
import {computed, h} from "vue";
import { VEmpty } from "@halo-dev/components";
import TablerClock from "~icons/tabler/clock";

const props = defineProps<NodeViewProps>();

const groupName = computed({
  get: () => {
    return (props.node?.attrs.groupName as string) || '';
  },
  set: (value: string) => {
    props.updateAttributes({ groupName: value });
  }
});

const orientation = computed(() => {
  return (props.node?.attrs.orientation as 'vertical' | 'horizontal' | 'alternating') || 'vertical';
});

const timelineComponent = computed(() => {
  if (!groupName.value) {
    return null;
  }
  return h('timeline-view', {
    'group-name': groupName.value,
    orientation: orientation.value,
  });
});
</script>

<template>
  <node-view-wrapper
    as="div"
    data-timeline-ui
    :class="['timeline-view-container', {'timeline-view-container--selected': selected}]">
    <div class="timeline-view-nav">
      <div class="timeline-view-nav-start">
        <div class=":uno: flex items-center gap-2">
          <TablerClock class=":uno: size-4" />
          <span>时间轴</span>
        </div>
      </div>
      <div class="timeline-view-nav-end">
        <FormKit
          v-model="groupName"
          type="select"
          name="groupName"
          :multiple="false"
          clearable
          searchable
          placeholder="请选择分组"
          action="/apis/api.timeline.xhhao.com/v1alpha1/timelinegroups"
          :request-option="{
            method: 'GET',
            pageField: 'page',
            sizeField: 'size',
            totalField: 'total',
            itemsField: 'items',
            labelField: 'spec.displayName',
            valueField: 'metadata.name',
          }"
          :classes="{
            wrapper: 'timeline-group-select-wrapper',
            input: 'timeline-group-select-input',
          }"
        />
      </div>
    </div>
    <div class="timeline-view-preview">
      <component
        v-if="groupName"
        :is="timelineComponent"
        :key="groupName"
      />
      <VEmpty
        v-else
        message="请在上方选择分组"
        title="未选择分组"
      />
    </div>
  </node-view-wrapper>
</template>

<style>
@layer halo-plugins.timeline {
  .timeline-view-container {
    border: 1px solid var(--ui-color-border);
    border-radius: var(--ui-radius-md);
    overflow: hidden;
    margin-top: 0.75em;
    background-color: var(--ui-color-surface);
  }

  .timeline-view-container--selected {
    border-color: var(--ui-color-primary);
    box-shadow: 0 0 0 1px var(--ui-color-primary);
  }

  .timeline-view-nav {
    border-bottom: 1px solid var(--ui-color-border);
    display: flex;
    padding: 5px 10px;
    align-items: center;
    color: var(--ui-color-foreground);
  }

  .timeline-view-nav-start {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 14px;
  }

  .timeline-view-nav-end {
    justify-content: flex-end;
  }

  .timeline-view-preview {
    padding: 5px 10px;
    background: transparent;
    --timeline-bg-color: transparent;
    --timeline-bg-color-hover: var(--ui-color-surface-hover);
  }

  .timeline-view-preview timeline-view {
    display: block;
  }

  .timeline-group-select-wrapper {
    min-width: 200px;
  }

  .timeline-group-select-input {
    font-size: 14px;
  }
}
</style>
