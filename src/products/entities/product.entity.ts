import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Product extends Document {
  @Prop()
  name: string;

  @Prop()
  price: number;

  // ⭐ เพิ่มตรงนี้
  @Prop({ type: [String], default: [] })
  color: string[];

  // ⭐ เพิ่มตรงนี้
  @Prop()
  description: string;

  @Prop()
  imageUrl?: string; // ⭐ ต้องมี
}

export const ProductSchema = SchemaFactory.createForClass(Product);
