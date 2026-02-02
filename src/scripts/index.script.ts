import { Logger } from '@nestjs/common';
import SetupUploadDir from './setup-upload-dir';

export class ScriptRunner {
    private readonly logger = new Logger(ScriptRunner.name);
    private setupUploadDir = new SetupUploadDir();

    run() {
        this.logger.log('Starting startup scripts...');

        try {
            this.runSetupScripts();
            this.logger.log('All startup scripts executed successfully');
        } catch (error) {
            this.logger.error(
                'Error while running startup scripts',
                error instanceof Error ? error.stack : undefined,
            );
            throw error;
        }
    }

    private runSetupScripts() {
        this.setupUploadDir.setupProfilesUploadDir()
        this.logger.debug('Setup scripts executed');
    }
}
