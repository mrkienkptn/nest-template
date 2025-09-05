import { CreateCatDto } from "./cat.dto";

export abstract class CatRepo {
    abstract createCat(createCatDto: CreateCatDto): Promise<any>
}
