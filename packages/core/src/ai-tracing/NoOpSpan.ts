/**
 * No Op Implementation for MastraAITracing
 */

import type {
  AITracing,
  AISpanType,
  CreateSpanOptions,
  EndSpanOptions,
  UpdateSpanOptions,
  ErrorSpanOptions,
  AISpan,
  AISpanTypeMap,
  AnyAISpan,
  ChildEventOptions,
  ChildSpanOptions,
  ExportedAISpan,
  TraceState,
} from './types';

export class NoOpAISpan<TType extends AISpanType = any> implements AISpan<TType> {
  public id: string;
  public traceId: string;

  isInternal: boolean;
  parent?: AnyAISpan | undefined;
  aiTracing: AITracing;
  traceState?: TraceState | undefined;
  name: string;
  type: TType;
  startTime: Date;
  endTime?: Date | undefined;
  attributes?: AISpanTypeMap[TType] | undefined;
  metadata?: Record<string, any> | undefined;
  input?: any;
  output?: any;
  errorInfo?:
    | { message: string; id?: string; domain?: string; category?: string; details?: Record<string, any> }
    | undefined;
  isEvent: boolean;

  constructor(options: CreateSpanOptions<TType>, aiTracing: AITracing) {
    this.id = 'no-op';
    this.traceId = 'no-op-trace';
    this.name = options.name;
    this.type = options.type;
    this.attributes = {} as AISpanTypeMap[TType];
    this.metadata = {};
    this.parent = options.parent;
    this.startTime = new Date();
    this.aiTracing = aiTracing;
    this.isEvent = options.isEvent ?? false;
    this.isInternal = false;
    this.traceState = options.traceState;
  }

  createChildSpan<TChildType extends AISpanType>(options: ChildSpanOptions<TChildType>): AISpan<TChildType> {
    return this.aiTracing.startSpan<TChildType>({ ...options, parent: this, isEvent: false });
  }

  createEventSpan<TChildType extends AISpanType>(options: ChildEventOptions<TChildType>): AISpan<TChildType> {
    return this.aiTracing.startSpan<TChildType>({ ...options, parent: this, isEvent: true });
  }

  get isRootSpan(): boolean {
    return false;
  }
  getParentSpanId(_includeInternalSpans?: boolean): string | undefined {
    return;
  }
  findParent<T extends AISpanType>(_spanType: T): AISpan<T> | undefined {
    return;
  }
  exportSpan(_includeInternalSpans?: boolean): ExportedAISpan<TType> | undefined {
    return;
  }

  end(_options?: EndSpanOptions<TType>): void {}

  error(_options: ErrorSpanOptions<TType>): void {}

  update(_options: UpdateSpanOptions<TType>): void {}

  get isValid(): boolean {
    return false;
  }

  get externalTraceId(): string | undefined {
    return;
  }
}
