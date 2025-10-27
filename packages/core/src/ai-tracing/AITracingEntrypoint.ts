import type { MastraPrimitives } from '../action';
import { MastraBase } from '../base.warning';
import { RegisteredLogger } from '../logger';
import type { IMastraLogger } from '../logger';
import type { Mastra } from '../mastra';
import type {
  AISpan,
  AISpanType,
  GetOrCreateSpanOptions,
  IModelSpanTracker,
  ObservabilityRegistryConfig,
  TracingContext,
} from './types';

export class AITracingEntrypoint extends MastraBase {
  constructor() {
    super({
      component: RegisteredLogger.AI_TRACING,
      name: 'ai tracing entrypoint',
    });
  }

  public setupAITracingRegistry(config?: ObservabilityRegistryConfig): void {
    if (config) {
      try {
        require('@mastra/observability');
      } catch (error: any) {
        this.logger.warn('@mastra/observability is a required dependency when using observability.');
      }
    }
    // no op
  }
  public async shutdownAITracingRegistry(): Promise<void> {
    // no op
  }

  public registerAITracingExporters(_mastra: Mastra) {}

  public initAITracingExporters(_mastra: Mastra) {}

  public setLoggers(_logger: IMastraLogger) {}

  public wrapMastra<T extends Mastra | (Mastra & MastraPrimitives) | MastraPrimitives>(
    mastra: T,
    _tracingContext: TracingContext,
  ): T {
    return mastra;
  }

  public getOrCreateSpan<T extends AISpanType>(_options: GetOrCreateSpanOptions<T>): AISpan<T> | undefined {
    return;
  }

  public getModelSpanTracker(_modelSpan?: AISpan<AISpanType.MODEL_GENERATION>): IModelSpanTracker | undefined {
    return;
  }
}

export const aiTracingEntrypoint = new AITracingEntrypoint();
