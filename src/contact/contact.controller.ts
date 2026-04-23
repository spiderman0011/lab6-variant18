import { Body, Controller, Get, Post } from '@nestjs/common';
import { ContactDto } from './dto/contact.dto';
import { ContactService } from './contact.service';

@Controller()
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Get('/api/health')
  getHealth() {
    return { ok: true, message: 'Server is working' };
  }

  @Post('/api/contact')
  async sendMessage(@Body() body: ContactDto) {
    return this.contactService.sendContactEmail(body);
  }
}
