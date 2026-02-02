import { Logger } from '@nestjs/common';
import { existsSync, mkdirSync } from 'fs';
import { join } from 'path';

class SetupUploadDir {
    private readonly logger = new Logger(SetupUploadDir.name);
    private readonly uploadDir = join(process.cwd(), 'uploads');

    setupProfilesUploadDir(): void {
        this.logger.log('Initializing profile upload directory...');

        const profilesUploadDir = join(this.uploadDir, 'profiles');

        if (existsSync(profilesUploadDir)) {
            this.logger.debug(`Upload directory already exists: ${profilesUploadDir}`);
            return;
        }

        try {
            mkdirSync(profilesUploadDir, { recursive: true });
            this.logger.log(`Upload directory created: ${profilesUploadDir}`);
        } catch (error) {
            this.logger.error(
                'Failed to create upload directory',
                error instanceof Error ? error.stack : undefined,
            );
            throw error;
        }
    }
}

export default SetupUploadDir
