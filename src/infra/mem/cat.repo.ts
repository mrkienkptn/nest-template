import { Injectable } from "@nestjs/common";
import { Mem } from "src/config/mem";
import { CreateCatDto } from "src/modules/cat/cat.dto";
import { type Cat } from "src/modules/cat/cat.model";
import { CatRepo } from "src/modules/cat/cat.repo";

@Injectable()
export class CatRepoMem extends CatRepo {
    constructor (private readonly mem: Mem) {
        super()
    }
    createCat(createCatDto: CreateCatDto): Promise<any> {
        const newCat: Cat = {
            age: createCatDto.age,
            breed: createCatDto.breed,
            name: createCatDto.name,
            id: 1
        }
        this.mem.set('cat', 'cat-1', newCat)
        return new Promise((res) => res(newCat))
    }
}
