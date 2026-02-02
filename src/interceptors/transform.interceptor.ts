import { CallHandler, ExecutionContext, NestInterceptor } from "@nestjs/common";
import { map } from "rxjs";


export class TransformInterceptor implements NestInterceptor {
    intercept(ctx: ExecutionContext, next: CallHandler) {
        return next.handle().pipe(map(({ data, message }: { data: unknown, message: string }) => ({
            data,
            message,
            success: true,
            timestamp: new Date().toISOString()
        })));
    }
}