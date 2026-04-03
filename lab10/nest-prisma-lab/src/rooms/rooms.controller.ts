

import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, UseInterceptors, NotFoundException, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam, ApiQuery } from '@nestjs/swagger';
import { RoomsService } from './rooms.service';
import { CreateRoomDto } from './dto/create-room.dto';
import { UpdateRoomDto } from './dto/update-room.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';
import { CacheInterceptor, CacheTTL, } from '@nestjs/cache-manager';
import { Throttle } from '@nestjs/throttler';

@ApiTags('rooms')
@ApiBearerAuth('access-token')
@UseGuards(JwtAuthGuard, RolesGuard)
@Throttle({ default: { ttl: 60000, limit: 10 } })
@Controller('rooms')

export class RoomsController {
  constructor(private readonly roomsService: RoomsService) {}

  // Public
  @UseInterceptors(CacheInterceptor)
  @CacheTTL(30000) // Cache for 30 seconds
  @Get()
  @ApiOperation({ summary: 'Retrieve all rooms' })
  @ApiQuery({ name: 'is_active', required: false, type: Boolean, description: 'Filter by active status', example: true })
  @ApiQuery({ name: 'min_price', required: false, type: Number, description: 'Minimum price per night', example: 1000 })
  @ApiQuery({ name: 'max_price', required: false, type: Number, description: 'Maximum price per night', example: 5000 })
  @ApiQuery({ name: 'min_capacity', required: false, type: Number, description: 'Minimum room capacity', example: 2 })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Number of results per page', example: 10 })
  @ApiQuery({ name: 'offset', required: false, type: Number, description: 'Number of results to skip', example: 0 })
  @ApiResponse({
    status: 200,
    description: 'List of all rooms',
    schema: {
      type: 'object',
      properties: {
        data: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'number', example: 1 },
              name: { type: 'string', example: 'Deluxe Room 201' },
              description: { type: 'string', example: 'Deluxe room with city view' },
              capacity: { type: 'number', example: 2 },
              price_per_night: { type: 'number', example: 2800 },
              image_url: { type: 'string', example: '/images/room201.jpg' },
              is_active: { type: 'boolean', example: true },
              created_at: { type: 'string', example: '2026-03-20T01:02:55.000Z' },
              updated_at: { type: 'string', example: '2026-03-20T01:02:55.000Z' },
            },
          },
        },
        total: { type: 'number', example: 5 },
        limit: { type: 'number', example: 10 },
        offset: { type: 'number', example: 0 },
      },
    },
  })
  @ApiResponse({ status: 429, description: 'Too Many Requests' })
  findAll(
    @Query('is_active') is_active?: string,
    @Query('min_price') min_price?: string,
    @Query('max_price') max_price?: string,
    @Query('min_capacity') min_capacity?: string,
    @Query('limit') limit?: string,
    @Query('offset') offset?: string,) {

    return this.roomsService.findAll({
      is_active: is_active !== undefined ? is_active === 'true' : undefined,
      min_price: min_price ? Number(min_price) : undefined,
      max_price: max_price ? Number(max_price) : undefined,
      min_capacity: min_capacity ? Number(min_capacity) : undefined,
      limit: limit ? Number(limit) : undefined,
      offset: offset ? Number(offset) : undefined,
    });
  }

  @UseInterceptors(CacheInterceptor)
  @UseGuards(JwtAuthGuard)
  @Get(':id')
  @ApiOperation({ summary: 'Retrieve a specific room by ID' })
  @ApiParam({ name: 'id', description: 'Room ID', type: Number })
  @ApiResponse({ status: 200, description: 'Room details', type: CreateRoomDto })
  @ApiResponse({ status: 404, description: 'Room not found' })
  @ApiResponse({ status: 429, description: 'Too Many Requests' })
  async findOne(@Param('id') id: string) {
    const room = await this.roomsService.findOne(+id);
    if (!room) {
      throw new NotFoundException(`Room with ID ${id} not found`);
    }
    return room;
}

  @Roles(Role.ADMIN)
  @UseGuards(JwtAuthGuard)
  @Patch(':id/disable')
  @ApiOperation({ summary: 'Disable a room' })
  @ApiParam({ name: 'id', description: 'Room ID', type: Number })
  @ApiResponse({ status: 200, description: 'Room disabled successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden - Admin only' })
  @ApiResponse({ status: 404, description: 'Room not found' })
  @ApiResponse({ status: 429, description: 'Too Many Requests' })
  disabled(@Param('id') id: number) {
    return this.roomsService.disable(+id);
  }

  @Roles(Role.ADMIN)
  @UseGuards(JwtAuthGuard)
  @Patch(':id/enable')
  @ApiOperation({ summary: 'Enable a room' })
  @ApiParam({ name: 'id', description: 'Room ID', type: Number })
  @ApiResponse({ status: 200, description: 'Room enabled successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden - Admin only' })
  @ApiResponse({ status: 404, description: 'Room not found' })
  @ApiResponse({ status: 429, description: 'Too Many Requests' })
  enable(@Param('id') id: number) {
    return this.roomsService.enable(+id);
  }

  @Post()
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Create a new room' })
  @ApiResponse({ status: 201, description: 'Room created successfully', type: CreateRoomDto }) // Returns the created object, conceptually matches DTO structure usually
  @ApiResponse({ status: 400, description: 'Bad Request' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden - Admin only' })
  @ApiResponse({ status: 429, description: 'Too Many Requests' })
  @UseGuards(JwtAuthGuard)
  create(@Body() dto: CreateRoomDto) {
    return this.roomsService.create(dto);
  }
  
  @Patch(':id')
  @Roles(Role.ADMIN)
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Update a room' })
  @ApiParam({ name: 'id', description: 'room ID', type: Number })
  @ApiResponse({ status: 200, description: 'Room updated successfully', type: CreateRoomDto })
  @ApiResponse({ status: 400, description: 'Bad Request' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden - Admin only' })
  @ApiResponse({ status: 404, description: 'Room not found' })
  @ApiResponse({ status: 429, description: 'Too Many Requests' })
  async update(@Param('id') id: string, @Body() dto: UpdateRoomDto) {
    try {
      return await this.roomsService.update(+id, dto);
    } catch (error) {
      if (error.code === 'P2025') {
        throw new NotFoundException(`Room with ID ${id} not found`);
      }
      throw error;
    }
  }

  @Delete(':id')
  @Roles(Role.ADMIN)
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Delete a room' })
  @ApiParam({ name: 'id', description: 'room ID', type: Number })
  @ApiResponse({
    status: 200,
    description: 'Room deleted successfully',
    schema: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: true },
      },
    },
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden - Admin only' })
  @ApiResponse({ status: 404, description: 'Room not found' })
  @ApiResponse({ status: 429, description: 'Too Many Requests' })
  async remove(@Param('id') id: string) {
    try {
      await this.roomsService.remove(+id);
      return { success: true };
    } catch (error) {
      if (error.code === 'P2025') {
        throw new NotFoundException(`Term with ID ${id} not found`);
      }
      throw error;
    }
  }
}