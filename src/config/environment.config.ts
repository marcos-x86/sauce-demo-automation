import * as dotenv from 'dotenv';

dotenv.config();

function getEnvVar(name: string): string {
    const value = process.env[name];

    if (!value || value.trim() === '') {
        throw new Error(`Missing required environment variable: ${name}`);
    }

    return value;
}

export class EnvConfig {
    static readonly BASE_URL = getEnvVar('BASE_URL');
    static readonly USER = getEnvVar('USER');
    static readonly PASS = getEnvVar('PASS');
}
