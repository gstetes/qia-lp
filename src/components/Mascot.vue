<script setup lang="ts">
import type { MascotSize, MascotState } from './mascot';

/**
 * O robô do logo como assistente. É decorativo: o texto ao lado sempre diz o mesmo que o estado.
 * O movimento só roda com motion-safe, para respeitar "reduzir movimento" do sistema.
 */
const { state = 'calm', size = 'md' } = defineProps<{
    state?: MascotState;
    size?: MascotSize;
}>();

const sizes: Record<MascotSize, string> = { sm: 'size-8', md: 'size-12', lg: 'size-24' };
</script>

<template>
    <svg
        viewBox="0 0 54 54"
        aria-hidden="true"
        :class="[
            sizes[size],
            'shrink-0',
            state === 'calm' || state === 'happy' ? 'motion-safe:animate-q-bob' : '',
            state === 'alert' ? 'motion-safe:animate-q-shake' : '',
        ]"
    >
        <circle cx="27" cy="27" r="25" :fill="state === 'alert' ? '#F59E0B' : '#339989'" />
        <circle
            v-if="state === 'working'"
            cx="27"
            cy="27"
            r="25"
            fill="none"
            stroke="#7DE2D1"
            stroke-width="3"
            stroke-dasharray="30 130"
            class="origin-center motion-safe:animate-q-spin"
        />
        <circle cx="27" cy="27" r="17" fill="#131515" />

        <g v-if="state === 'happy'" stroke="#7DE2D1" stroke-width="2.4" fill="none" stroke-linecap="round">
            <path d="M18 26 q3 -4 6 0" />
            <path d="M30 26 q3 -4 6 0" />
        </g>
        <g
            v-else-if="state === 'calm'"
            class="origin-center [transform-box:fill-box] motion-safe:animate-q-blink"
            fill="#7DE2D1"
        >
            <ellipse cx="21" cy="26" rx="3" ry="3.4" />
            <ellipse cx="33" cy="26" rx="3" ry="3.4" />
        </g>
        <g
            v-else
            class="origin-center [transform-box:fill-box] motion-safe:animate-q-blink"
            :fill="state === 'alert' ? '#FCD34D' : '#7DE2D1'"
        >
            <path d="M17 24 l8 3 l-8 1z" />
            <path d="M37 24 l-8 3 l8 1z" />
        </g>
    </svg>
</template>
