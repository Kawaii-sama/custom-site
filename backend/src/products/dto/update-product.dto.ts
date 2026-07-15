import { IsArray, IsIn, IsOptional, IsString, IsUrl } from "class-validator";
import { GlowColor } from "../entities/product.entity";

export class UpdateProductDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsUrl()
  url?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];

  @IsOptional()
  @IsIn(["purple", "mint", "pink"])
  glowColor?: GlowColor;
}
