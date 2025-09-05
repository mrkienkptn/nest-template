import { Controller, Get, Post, Body } from '@nestjs/common';
import { type CreateCatDto } from './cat.dto';
import { CatService } from './cat.service';
import { type Cat } from './cat.model'
import { Response } from 'src/shared';
@Controller('cats')
export class CatController {
  constructor(private readonly catsService: CatService) {}

  @Post()
  async create(@Body() createCatDto: CreateCatDto) {
    const createdCat = await this.catsService.create(createCatDto);
    return new Response().withData(createdCat)
  }
}
