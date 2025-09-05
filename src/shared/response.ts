import { ApiProperty } from '@nestjs/swagger'

export class Response<T> {
  @ApiProperty()
  private ec: number
  @ApiProperty()
  private msg: string
  @ApiProperty()
  private total: number
  @ApiProperty()
  private data: T
  constructor () {
    this.ec = 0
  }

  withEc (ec: number): this {
    this.ec = ec
    return this
  }

  withMsg (msg: string): this {
    this.msg = msg
    return this
  }

  withTotal (total: number): this {
    this.total = total
    return this
  }

  withData (data: T): this {
    this.data = data
    return this
  }
}
