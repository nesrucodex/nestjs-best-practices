import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { Request } from "express";
import { Observable } from "rxjs";
import { ROLE_KEY } from "src/decorators/roles.decorator";
import { User } from "src/generated/prisma/client";
import { UserRole } from "src/generated/prisma/enums";

@Injectable()
export class RolesGuard implements CanActivate {
    constructor(private reflector: Reflector) { }
    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
        const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(ROLE_KEY, [context.getHandler(), context.getClass()])

        // If no roles are required, let the request through
        if (!requiredRoles) {
            return true;
        }

        const ctx = context.switchToHttp()
        const req = ctx.getRequest<Request>()

        const authUser = req.user as User

        // Check if the user has at least one of the required roles
        return requiredRoles.some((role) => authUser?.role === role);
    }
}