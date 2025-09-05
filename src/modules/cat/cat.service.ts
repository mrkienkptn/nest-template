import { Injectable } from '@nestjs/common';
import { CatRepo } from './cat.repo';
import { type CreateCatDto } from './cat.dto';

@Injectable()
export class CatService {

  constructor(private catRepo: CatRepo) {
    
  }
  create(createCatDto: CreateCatDto): Promise<any> {
    return this.catRepo.createCat(createCatDto)
  }
}
