import { Injectable, ConflictException, BadRequestException, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';
import { Role } from '@prisma/client';
import { JwtService } from '@nestjs/jwt';
@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const { username, password } = registerDto;
    try {
    const existingUser = await this.prisma.userModel.findUnique({
      where: { username },
    });

    if (existingUser) {
      throw new ConflictException('User with this username already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await this.prisma.userModel.create({
      data: {
        username,
        password: hashedPassword,
        role: Role.USER, 
      },
    });

    return {
      message: 'User registered successfully',
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
      },
    };
  } catch (e: any) {
      if(typeof e?.message === 'string' &&
        e.message.toLowerCase().includes('unique'))
      {
        throw new BadRequestException('User with this username already exists');
      }
        throw new BadRequestException(e?.message ?? 'Registration failed');
    }
}
  async validateUser(username: string, pass: string): Promise<any> {
    const user = await this.prisma.userModel.findUnique({ where: { username } });
    if (user && (await bcrypt.compare(pass, user.password))) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }
  async login(loginDto: LoginDto) {
    const user = await this.validateUser(loginDto.username, loginDto.password);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const payload = { username: user.username, sub: user.id, role: user.role};
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
