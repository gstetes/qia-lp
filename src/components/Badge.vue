<script setup lang="ts">
type BadgeVariant = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

const { variant = 'neutral' } = defineProps<{
    variant?: BadgeVariant;
}>();

const variants: Record<BadgeVariant, string> = {
    neutral: 'bg-muted text-muted-foreground',
    success: 'bg-success-50 text-success-700',
    warning: 'bg-warning-50 text-warning-700',
    danger: 'bg-danger-50 text-danger-700',
    info: 'bg-primary-50 text-primary-700',
};
</script>

<template>
    <span
        :class="variants[variant]"
        class="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold [&>svg]:size-3.5 [&>svg]:shrink-0"
    >
        <slot />
    </span>
</template>
