import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import * as admin from 'firebase-admin';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class NotificationsService implements OnModuleInit {
    private readonly logger = new Logger(NotificationsService.name);

    constructor(private configService: ConfigService) { }

    onModuleInit() {
        const credentialPath = this.configService.get<string>('FIREBASE_CREDENTIAL_PATH');
        if (credentialPath) {
            try {
                // eslint-disable-next-line @typescript-eslint/no-var-requires
                const serviceAccount = require(credentialPath);
                admin.initializeApp({
                    credential: admin.credential.cert(serviceAccount),
                });
                this.logger.log('Firebase Admin initialized successfully');
            } catch (error) {
                this.logger.error('Failed to initialize Firebase Admin', error);
            }
        } else {
            this.logger.warn('FIREBASE_CREDENTIAL_PATH not provided. Notifications will not be sent.');
        }
    }

    async sendNotification(token: string, title: string, body: string) {
        if (!admin.apps.length) {
            this.logger.warn('Firebase Admin not initialized. Skipping notification.');
            return;
        }

        try {
            const message = {
                notification: {
                    title,
                    body,
                },
                token,
            };

            const response = await admin.messaging().send(message);
            this.logger.log(`Successfully sent message: ${response}`);
            return response;
        } catch (error) {
            this.logger.error('Error sending message:', error);
            throw error;
        }
    }
}
