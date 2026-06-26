import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import {
  Product,
  ProductDocument,
} from './schemas/product.schema';

import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name)
    private productModel: Model<ProductDocument>,
  ) {}

  async create(createProductDto: CreateProductDto) {
    try {
      const product = new this.productModel(
        createProductDto,
      );

      return await product.save();
    } catch (error) {
      throw new BadRequestException(
        'Failed to create product',
      );
    }
  }

  async findAll() {
    return await this.productModel.find();
  }

  async findOne(id: string) {
    const product =
      await this.productModel.findById(id);

    if (!product) {
      throw new NotFoundException(
        'Product not found',
      );
    }

    return product;
  }

  async update(
    id: string,
    updateProductDto: UpdateProductDto,
  ) {
    const updatedProduct =
      await this.productModel.findByIdAndUpdate(
        id,
        updateProductDto,
        {
          new: true,
        },
      );

    if (!updatedProduct) {
      throw new NotFoundException(
        'Product not found',
      );
    }

    return updatedProduct;
  }

  async remove(id: string) {
    const deletedProduct =
      await this.productModel.findByIdAndDelete(id);

    if (!deletedProduct) {
      throw new NotFoundException(
        'Product not found',
      );
    }

    return {
      message: 'Product deleted successfully',
    };
  }

  async search(query: string) {
    return await this.productModel.find({
      name: {
        $regex: query,
        $options: 'i',
      },
    });
  }
}