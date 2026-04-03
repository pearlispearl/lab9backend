import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateRoomDto } from './dto/create-room.dto';
import { UpdateRoomDto } from './dto/update-room.dto';
import { PrismaService } from '../prisma/prisma.service'; 
import { Logger } from '@nestjs/common';

@Injectable()
export class RoomsService {
  constructor(private readonly prisma: PrismaService) {}
  private readonly logger = new Logger('RoomsService');

  async findAll(filters?: {
    is_active? : boolean;
    min_price?: number;
    max_price?: number;
    min_capacity?: number;
    limit?: number;
    offset?: number;
  } ) {
    this.logger.log(`executing findAll()`)
    const where: any = {}

    if(filters?.is_active !== undefined){
      where.is_active = filters.is_active;
    }

    if(filters?.min_price !== undefined || filters?.max_price !== undefined) {
      where.price_per_night = {};
      if (filters?.min_price !== undefined) where.price_per_night.gte = filters.min_price;
      if(filters?.max_price !== undefined) where.price_per_night.lte = filters.max_price;
    }
    if(filters?.min_capacity !== undefined) {
      where.capacity = { gte: filters.min_capacity};
    }
    const limit = filters?.limit ?? 10;
    const offset = filters?.offset ?? 0;

    const [data, total] = await Promise.all([
      this.prisma.rooms.findMany({
        where,
        take: limit,
        skip: offset,
      }),
      this.prisma.rooms.count({ where}),
    ]);
    return {data, total, limit, offset};
  }

  async findOne(id:number) {
    this.logger.log(`executing findOne()`)
    const room = await this.prisma.rooms.findUnique({ where: { id } });
    if(!room) {
      this.logger.warn(`Oh no! Room ${id} cannot be found`);
      throw new NotFoundException(`Room ${id} not Found`);
    }
    return room;
  }

  async disable(id: number) {
    try{
      this.logger.log(`executing disable()`)
      await this.findOne(id);
      return this.prisma.rooms.update({
      where: { id },
      data: { is_active: false },
    });
    } catch (e) {
      this.logger.error(`Failed to disable room ${id}: ${e?.message ?? e}`);
      throw e;
    }
    
  }

  async enable(id: number) {
    try{
      this.logger.log(`executing enable()`)
      await this.findOne(id);
      return this.prisma.rooms.update({
      where: { id },
      data: { is_active: true },
    });
    } catch (e) {
      this.logger.error(`Failed to enable room ${id}: ${e?.message ?? e}`);
      throw e;
    }
  }

  async create(dto: CreateRoomDto) {
    this.logger.log(`executing create()`);
    try {
      return await this.prisma.rooms.create({
        data: {
          name: dto.name,
          description: dto.description,
          capacity: dto.capacity,
          price_per_night: dto.price_per_night,
          image_url: dto.image_url,
          is_active: dto.is_active ?? true,
        },
      });
    } catch (e: any) {
      if(typeof e?.message === 'string' &&
        e.message.toLowerCase().includes('unique'))
      {
              this.logger.error(`Oh no! cannot create room. Room with name ${dto.name} already exists`);
        throw new BadRequestException('Room with this name already exists');
      }
        throw new BadRequestException(e?.message ?? 'Create failed');
    }
  }

  async update(id: number, dto: UpdateRoomDto) {
    this.logger.log(`executing update()`);
    try {
      await this.findOne(id);
      return await this.prisma.rooms.update({
        where: {id},
        data: {
          ...(dto.name           && { name: dto.name }),
          ...(dto.description    !== undefined && { description: dto.description }),
          ...(dto.capacity       && { capacity: dto.capacity }),
          ...(dto.price_per_night && { price_per_night: dto.price_per_night }),
          ...(dto.image_url      !== undefined && { image_url: dto.image_url }),
          ...(dto.is_active      !== undefined && { is_active: dto.is_active }),
          updated_at: new Date(),
        },
      });
    } catch (e: any) {
      this.logger.error(`Failed to update room ${id}: ${e?.message ?? e}`);
      throw e;
    }
  }

  async remove(id: number) {
    this.logger.log(`executing remove()`);
    try {
      await this.findOne(id); 
      await this.prisma.rooms.delete({ where: { id } });
      return { message: `Room ${id} deleted successfully` };
    } catch (e: any) {
      this.logger.error(`Failed to delete room ${id}: ${e?.message ?? e}`);
      throw e;
    }
  }


  // findOne(id: number) {
  //   return `This action returns a #${id} room`;
  // }

  // update(id: number, updateRoomDto: UpdateRoomDto) {
  //   return `This action updates a #${id} room`;
  // }

  // remove(id: number) {
  //   return `This action removes a #${id} room`;
  // }
}
