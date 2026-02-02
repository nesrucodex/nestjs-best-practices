import { SetMetadata } from "@nestjs/common"
import { Reflector } from "@nestjs/core"
import { UserRole } from "src/generated/prisma/enums"

export const ROLE_KEY = 'roles'
export const Roles = (...roles: UserRole[]) => {
    return SetMetadata(ROLE_KEY, roles)
}

// Other way to create decorator
export const RequiredRoles = Reflector.createDecorator<UserRole[]>()