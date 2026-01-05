import { Controller, Post, Body } from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { ApiTags, ApiOperation, ApiBody } from '@nestjs/swagger';

@ApiTags('notifications')
@Controller('notifications')
export class NotificationsController {
    constructor(private readonly notificationsService: NotificationsService) { }

    @Post('send')
    @ApiOperation({ summary: 'Send a test notification' })
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                token: { type: 'string', example: 'fcm_token_here' },
                title: { type: 'string', example: 'Test Notification' },
                body: { type: 'string', example: 'This is a test message' },
            },
        },
    })
    async send(@Body() body: { token: string; title: string; body: string }) {
        return await this.notificationsService.sendNotification(
            body.token,
            body.title,
            body.body,
        );
    }
}
