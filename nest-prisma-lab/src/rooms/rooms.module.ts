import { Module } from '@nestjs/common';
import { RoomsService } from './rooms.service';
import { RoomsController } from './rooms.controller';
import { PrismaService } from '../prisma/prisma.service'; 
import { JwtModule } from '@nestjs/jwt';
import {RolesGuard} from '../auth/guards/roles.guard';
import { Reflector } from '@nestjs/core';
import { CacheModule } from '@nestjs/cache-manager';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'secretKey',
      signOptions: { expiresIn: '1h' },
    }),
    // CacheModule.register(),
  ],
  controllers: [RoomsController],
  providers: [RoomsService,PrismaService, RolesGuard, Reflector ]
  
})
export class RoomsModule {}
