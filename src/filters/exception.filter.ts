import { ArgumentsHost, Catch, ExceptionFilter, HttpException } from "@nestjs/common";
import { Response } from "express";
import { ZodValidationException } from "nestjs-zod";
import { PrismaClientKnownRequestError } from "src/generated/prisma/internal/prismaNamespace";
import { ZodError } from "zod/v4";

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
    catch(exception: unknown, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();

        const req = ctx.getRequest<Request>()

        let status = 500;
        let message = 'Internal server error';
        let code = 'InternalServerException';
        let error: object | string | null = null

        if (exception instanceof HttpException) {
            message = exception.message;
            status = exception.getStatus();
            code = exception.name
            error = exception.getResponse()
        }

        if (exception instanceof PrismaClientKnownRequestError) {
            // Handle specific Prisma errors
            if (exception.code === 'P2002') { // Unique constraint failed
                message = 'Unique constraint failed: A record with this value already exists.';
                status = 400;
            } else {
                message = exception.message;
                status = 400;
            }

            code = exception.code
            error = exception.cause as object
        }

        if(exception instanceof ZodValidationException) {
            const zodError = exception.getZodError();
            if (zodError instanceof ZodError) {
                message = zodError.issues.at(0)?.message || 'Validation error';
                status = 400;
                error = zodError.issues
                code = 'ZodValidationException'
            }
        }

        response.status(status).json({
            path: req.url,
            success: false,
            message,
            error,
            code,
            timestamp: new Date().toISOString()
        });
    }
}