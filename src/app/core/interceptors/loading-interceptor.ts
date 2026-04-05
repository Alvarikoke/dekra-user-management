import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize } from 'rxjs';
import { LOADING_REQUEST } from '../http/loading-request';
import { LoadingService } from '../services/loading';

export const loadingInterceptor: HttpInterceptorFn = (request, next) => {
  const loadingService = inject(LoadingService);
  const loadingRequest = request.context.get(LOADING_REQUEST);

  const requestId = loadingService.start(loadingRequest);

  return next(request).pipe(
    finalize(() => loadingService.stop(requestId))
  );
};