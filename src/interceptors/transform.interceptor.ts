import { CallHandler, ExecutionContext, NestInterceptor } from "@nestjs/common";
import { Request } from "express";
import { map } from "rxjs";


export class TransformInterceptor implements NestInterceptor {
    intercept(ctx: ExecutionContext, next: CallHandler) {
        const req = ctx.switchToHttp().getRequest<Request>()
        return next.handle().pipe(map((data: unknown) => ({
            path: req.url,
            data,
            success: true,
            timestamp: new Date().toISOString()
        })));
    }
}