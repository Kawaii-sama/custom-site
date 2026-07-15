import { Injectable, Logger } from "@nestjs/common";
import { randomUUID } from "crypto";
import { CreateContactDto } from "./dto/create-contact.dto";
import { ContactMessage } from "./entities/contact.entity";

/**
 * In-memory inbox for demo purposes. In production this would persist
 * to MongoDB/PostgreSQL and likely fire off a notification email —
 * both slot in here without touching the controller.
 */
@Injectable()
export class ContactService {
  private readonly logger = new Logger(ContactService.name);
  private messages: ContactMessage[] = [];

  create(dto: CreateContactDto): ContactMessage {
    const entry: ContactMessage = {
      id: randomUUID(),
      createdAt: new Date(),
      ...dto,
    };
    this.messages.push(entry);
    this.logger.log(`New contact message from ${entry.email}`);
    return entry;
  }

  findAll(): ContactMessage[] {
    return this.messages;
  }
}
