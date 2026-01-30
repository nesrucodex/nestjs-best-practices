import { Body, Controller, Get, HttpCode, HttpStatus, Post, Req, Res, UseFilters, UseGuards, UseInterceptors } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiCreatedResponse, ApiBody, ApiResponse } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { UserCreateDto, UserDto, UserLoginDto } from './auth.dto';
import { Request, Response } from 'express';
import { TransformInterceptor } from 'src/interceptors/transform.interceptor';
import { AllExceptionsFilter } from 'src/filters/exception.filter';
import { AuthGuard } from '@nestjs/passport';
import { User } from 'src/generated/prisma/client';

@UseFilters(AllExceptionsFilter)
@Controller('auth')
@ApiTags('Authentication')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @UseInterceptors(TransformInterceptor)
  @Post('register')
  @ApiOperation({ summary: 'Create new user account' })
  @ApiBody({ type: UserCreateDto })
  @ApiCreatedResponse({ description: 'User successfully created' })
  async registerUser(@Body() payload: UserCreateDto) {
    const user = await this.authService.registerUser(payload);
    return { user };
  }

  @Post('login')
  @ApiOperation({ summary: 'Login user' })
  @ApiBody({ type: UserLoginDto })
  @ApiCreatedResponse({ description: 'User successfully logged in' })
  async login(@Body() payload: UserLoginDto, @Res({ passthrough: true }) res: Response) {
    const { accessToken } = await this.authService.login(payload);
    res.cookie('access_token', accessToken, { httpOnly: true, sameSite: 'lax' });
    return { accessToken };
  }

  @Post('logout')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiTags('Authentication')
  @ApiOperation({ summary: 'Logout user' })
  @ApiResponse({ description: 'User successfully logged out', status: 204 })
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie('access_token', { httpOnly: true, sameSite: 'lax' });

    return null
  }


  @Get('/profile')
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Get user profile' })
  @ApiResponse({ description: 'User profile retrieved successfully', status: HttpStatus.OK, type: UserDto })
  async getUserProfile(@Req() req: Request) {
    const authUser = req.user as User
    const user = await this.authService.getUserProfile(authUser.id)
    return user
  }


}