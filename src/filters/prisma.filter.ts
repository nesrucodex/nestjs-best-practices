import { ArgumentsHost, Catch, ExceptionFilter, HttpStatus, Logger } from '@nestjs/common';
import { Response } from 'express';
import { PrismaClientKnownRequestError } from 'src/generated/prisma/internal/prismaNamespace';

@Catch(PrismaClientKnownRequestError)
export class PrismaExceptionFilter implements ExceptionFilter {
    private readonly logger = new Logger(PrismaExceptionFilter.name);

    catch(exception: PrismaClientKnownRequestError, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const request = ctx.getRequest<Request>();

        let status = HttpStatus.INTERNAL_SERVER_ERROR;
        let message = 'Internal server error';

        // Handle specific Prisma Error Codes
        switch (exception.code) {
            case 'P2002': // Unique constraint failed
                status = HttpStatus.CONFLICT;
                message = `Unique constraint failed on the fields: ${(exception.meta?.target as string[])?.join(', ')}`;
                break;
            case 'P2025': // Record not found
                status = HttpStatus.NOT_FOUND;
                message = (exception.meta?.cause as string) || 'Record not found';
                break;
            case 'P2003': // Foreign key constraint failed
                status = HttpStatus.BAD_REQUEST;
                message = 'Foreign key constraint failed';
                break;
            default:
                this.logger.error(`Unhandled Prisma Error: ${exception.code}`, exception.stack);
                break;
        }

        response.status(status).json({
            path: request.url,
            timestamp: new Date().toISOString(),
            message: message,
            code: exception.code,
        });
    }
}