/**
 * Mastra AI Tracing
 */

import { AITracingEntrypoint } from './AITracingEntrypoint';

// Core types and interfaces
export * from './types';
export * from './utils';
export * from './NoOpRegistry';
export * from './NoOpSpan';
export * from './NoOpTracer';
export * from './AITracingEntrypoint';

export const aiTracingEntrypoint = new AITracingEntrypoint();
