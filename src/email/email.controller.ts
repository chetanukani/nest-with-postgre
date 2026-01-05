import { Controller, Post, Body } from '@nestjs/common';
import { EmailService } from './email.service';
import { ApiTags, ApiOperation, ApiBody } from '@nestjs/swagger';

@ApiTags('email')
@Controller('email')
export class EmailController {
    constructor(private readonly emailService: EmailService) { }

    @Post('send')
    @ApiOperation({ summary: 'Send a test email' })
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                to: { type: 'string', example: 'test@example.com' },
                subject: { type: 'string', example: 'Test Email' },
                text: { type: 'string', example: 'This is a test email' },
            },
        },
    })
    async send(@Body() body: { to: string; subject: string; text: string }) {
        return await this.emailService.sendEmail(
            body.to,
            body.subject,
            body.text,
        );
    }
}
