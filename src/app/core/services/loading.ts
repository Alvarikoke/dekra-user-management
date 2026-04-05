import { computed, Injectable, signal } from '@angular/core';
import { LoadingMode, LoadingRequest } from '../http/loading-request';

type ActiveLoadingRequest = LoadingRequest & {
  id: number;
};

@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  private nextRequestId = 0;
  private readonly activeRequests = signal<ActiveLoadingRequest[]>([]);

  private readonly activeBlockingRequest = computed(() => {
    const blockingRequests = this.activeRequests().filter((request) => request.mode === 'blocking');

    return blockingRequests.at(-1) ?? null;
  });

  readonly isBlocking = computed(() => this.activeBlockingRequest() !== null);
  readonly blockingSubtitle = computed(() => this.activeBlockingRequest()?.subtitle || 'Loading data');

  start(request: LoadingRequest): number {
    const requestId = ++this.nextRequestId;

    this.activeRequests.update((requests) => [
      ...requests,
      { ...request, id: requestId }
    ]);

    return requestId;
  }

  stop(requestId: number): void {
    this.activeRequests.update((requests) => requests.filter((request) => request.id !== requestId));
  }

  isInlineLoading(key: string): boolean {
    return this.activeRequests().some((request) => request.mode === 'inline' && request.key === key);
  }

  getInlineSubtitle(key: string): string {
    const inlineRequests = this.activeRequests().filter((request) => request.mode === 'inline' && request.key === key);

    return inlineRequests.at(-1)?.subtitle || 'Loading data';
  }

  isBlockingLoading(): boolean {
    return this.isBlocking();
  }

  getBlockingSubtitle(): string {
    return this.blockingSubtitle();
  }
}