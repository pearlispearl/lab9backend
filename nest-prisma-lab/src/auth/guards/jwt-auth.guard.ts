import { Injectable,CanActivate, ExecutionContext, UnauthorizedException  } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

@Injectable()
export class JwtAuthGuard implements CanActivate {
    constructor(private jwtService: JwtService) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
      const request = context.switchToHttp().getRequest<Request>();
      //  Extract token from Authorization header
      const token = this.extractTokenFromHeader(request);
      if (!token) {
        throw new UnauthorizedException('No token provided');
      }
  // 2. Verify & decode the token
      try {
        const payload = await this.jwtService.verifyAsync(token, {
          secret: process.env.JWT_SECRET,
        });
      // 3. Attach user info to the request object
        request['user'] = payload;
      } catch {
        throw new UnauthorizedException('Invalid or expired token');
      }
// 4. Return true for valid tokens
      return true;
  }

  private extractTokenFromHeader(request: Request):string | null {
    const authHeader = request.headers['authorization'];
    if (!authHeader) return null;

    const [type,token] = authHeader.split(' ');
    return type == 'Bearer' && token ? token : null;
  }
}