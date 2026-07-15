import { IsArray, IsIn, IsNotEmpty, IsString, IsUrl } from "class-validator";
import { GlowColor } from "../entities/product.entity";

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  slug: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsUrl()
  url: string;

  @IsArray()
  @IsString({ each: true })
  tags: string[];

  @IsIn(["purple", "mint", "pink"])
  glowColor: GlowColor;
}
