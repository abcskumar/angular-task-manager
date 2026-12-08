
import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  console.log('Request URL:', req.url);

  const authReq = req.clone({
    setHeaders: {
      Authorization: 'Bearer fake-token-123'
    }
  });

  return next(authReq);
};
