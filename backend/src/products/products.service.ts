import { Injectable, NotFoundException } from "@nestjs/common";
import { randomUUID } from "crypto";
import { Product } from "./entities/product.entity";
import { CreateProductDto } from "./dto/create-product.dto";
import { UpdateProductDto } from "./dto/update-product.dto";

/**
 * In-memory data store, seeded with the five live AI47Labs products.
 *
 * This keeps the take-home/demo runnable with zero external setup.
 * To back it with MongoDB instead:
 *   1. `npm i @nestjs/mongoose mongoose` (already in package.json)
 *   2. Add a Mongoose schema next to entities/product.entity.ts
 *   3. Replace the array below with a Mongoose Model<Product>
 *      injected via @InjectModel(Product.name)
 * The controller and DTOs don't need to change either way —
 * that's the point of keeping the service as the only data-access layer.
 */
@Injectable()
export class ProductsService {
  private products: Product[] = [
    {
      id: "1",
      name: "Persona Pilot",
      slug: "persona-pilot",
      description:
        "Boost your LinkedIn presence effortlessly and authentically. An AI-powered Chrome extension that helps founders, consultants, and professionals show up consistently with content that resonates.",
      url: "https://personapilot.in/",
      tags: ["Chrome Extension", "Personal Branding"],
      glowColor: "purple",
    },
    {
      id: "2",
      name: "Yoda LMS",
      slug: "yoda-lms",
      description:
        "A comprehensive learning management system that streamlines training and education — registration, course creation, enrollment, and deadline-based assignments with real-time tracking.",
      url: "https://appdev.yodalms.com/",
      tags: ["LMS", "EdTech"],
      glowColor: "mint",
    },
    {
      id: "3",
      name: "AI Tutor",
      slug: "ai-tutor",
      description:
        "An interactive learning platform built for IIT JEE prep. Delivers personalized study plans, adaptive quizzes, and real-time performance analytics tailored to each student.",
      url: "https://tutor.aipersonaz.com/",
      tags: ["Adaptive Learning", "Test Prep"],
      glowColor: "pink",
    },
    {
      id: "4",
      name: "Edu Assist",
      slug: "edu-assist",
      description:
        "Simplifies and supercharges lesson planning, assessments, and classroom organization. Smart tools for quizzes, class notes, and test papers save teachers real time.",
      url: "https://eduassist-website.vercel.app/",
      tags: ["Lesson Planning", "Assessments"],
      glowColor: "purple",
    },
    {
      id: "5",
      name: "UPSC Evaluator",
      slug: "upsc-evaluator",
      description:
        "An AI essay evaluator built for UPSC civil services aspirants. Scores and critiques written answers against real exam rubrics, then returns structured feedback.",
      url: "https://fe-essay.onrender.com/",
      tags: ["Essay Grading", "Civil Services"],
      glowColor: "mint",
    },
  ];

  findAll(): Product[] {
    return this.products;
  }

  findOne(id: string): Product {
    const product = this.products.find((p) => p.id === id || p.slug === id);
    if (!product) throw new NotFoundException(`Product "${id}" not found`);
    return product;
  }

  create(dto: CreateProductDto): Product {
    const product: Product = { id: randomUUID(), ...dto };
    this.products.push(product);
    return product;
  }

  update(id: string, dto: UpdateProductDto): Product {
    const product = this.findOne(id);
    Object.assign(product, dto);
    return product;
  }

  remove(id: string): void {
    const index = this.products.findIndex((p) => p.id === id);
    if (index === -1) throw new NotFoundException(`Product "${id}" not found`);
    this.products.splice(index, 1);
  }
}
