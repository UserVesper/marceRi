// Curvas e molas compartilhadas
export const EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const SPRING_SNAPPY = { type: "spring" as const, stiffness: 450, damping: 32 };
export const SPRING_MODAL = { type: "spring" as const, duration: 0.35, bounce: 0.1 };
