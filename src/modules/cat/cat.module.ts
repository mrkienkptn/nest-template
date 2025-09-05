import { Module } from '@nestjs/common';
import { CatController } from './cat.controller';
import { CatService } from './cat.service';
import { CatRepo } from './cat.repo';
import { CatRepoMem } from 'src/infra/mem/cat.repo';

@Module({
    controllers: [CatController],
    providers: [
        CatService,
        { provide: CatRepo, useClass: CatRepoMem }
    ]
})

export class CatModule{}