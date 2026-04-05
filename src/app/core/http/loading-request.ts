import { HttpContext, HttpContextToken } from '@angular/common/http';

export type LoadingMode = 'blocking' | 'inline';

export type LoadingRequest = {
  key: string;
  subtitle: string;
  mode: LoadingMode;
};

const DEFAULT_LOADING_REQUEST: LoadingRequest = {
  key: 'global',
  subtitle: 'Loading data',
  mode: 'blocking'
};

export const LOADING_REQUEST = new HttpContextToken<LoadingRequest>(() => DEFAULT_LOADING_REQUEST);

export const createLoadingContext = (request: Partial<LoadingRequest> & Pick<LoadingRequest, 'subtitle'>): HttpContext =>
  new HttpContext().set(LOADING_REQUEST, {
    key: request.key ?? DEFAULT_LOADING_REQUEST.key,
    subtitle: request.subtitle,
    mode: request.mode ?? DEFAULT_LOADING_REQUEST.mode
  });