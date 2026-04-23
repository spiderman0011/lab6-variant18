import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import Mailjet from 'node-mailjet';
import { ContactDto } from './dto/contact.dto';

@Injectable()
export class ContactService {
  async sendContactEmail(data: ContactDto) {
    const apiKey = process.env.MJ_APIKEY_PUBLIC;
    const apiSecret = process.env.MJ_APIKEY_PRIVATE;
    const mailFrom = process.env.MAIL_FROM;
    const mailTo = process.env.MAIL_TO;
    const siteTitle = process.env.SITE_TITLE || 'CV site';

    if (!apiKey || !apiSecret || !mailFrom || !mailTo) {
      throw new BadRequestException(
        'Environment variables are missing. Fill in .env first.',
      );
    }

    const mailjet = new Mailjet({
      apiKey,
      apiSecret,
    });

    try {
      await mailjet.post('send', { version: 'v3.1' }).request({
        Messages: [
          {
            From: {
              Email: mailFrom,
              Name: siteTitle,
            },
            To: [
              {
                Email: mailTo,
                Name: 'Student',
              },
            ],
            Subject: `New message from ${siteTitle}`,
            TextPart: [
              `Name: ${data.name}`,
              `Email: ${data.email}`,
              `Subject: ${data.subject}`,
              '',
              'Message:',
              data.message,
            ].join('\n'),
            HTMLPart: this.buildHtml(data, siteTitle),
            ReplyTo: {
              Email: data.email,
              Name: data.name,
            },
          },
        ],
      });

      return {
        success: true,
        message: 'Повідомлення успішно надіслано.',
      };
    } catch (error) {
      console.error('Mailjet send error:', error);
      throw new InternalServerErrorException(
        'Не вдалося надіслати email. Перевір ключі Mailjet і підтверджений sender.',
      );
    }
  }

  private buildHtml(data: ContactDto, siteTitle: string): string {
    return `
      <div style="font-family:Arial,Helvetica,sans-serif;max-width:700px;margin:0 auto;padding:24px;color:#111827;line-height:1.55;">
        <h1 style="font-size:40px;margin:0 0 28px;font-weight:800;color:#111827;">New message from ${this.escapeHtml(siteTitle)}</h1>

        <p style="font-size:18px;margin:0 0 18px;"><strong>Name:</strong> ${this.escapeHtml(data.name)}</p>
        <p style="font-size:18px;margin:0 0 18px;"><strong>Email:</strong> <a href="mailto:${this.escapeHtml(data.email)}">${this.escapeHtml(data.email)}</a></p>
        <p style="font-size:18px;margin:0 0 18px;"><strong>Subject:</strong> ${this.escapeHtml(data.subject)}</p>
        <p style="font-size:18px;margin:0 0 10px;"><strong>Message:</strong></p>
        <div style="font-size:18px;white-space:pre-wrap;">${this.escapeHtml(data.message)}</div>
      </div>
    `.trim();
  }

  private escapeHtml(value: string): string {
    return value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
}
