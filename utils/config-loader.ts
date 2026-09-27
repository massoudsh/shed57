import * as dotenv from 'dotenv'
import { z } from 'zod'

// Load environment variables from a .env file in the root directory
dotenv.config()

/**
 * Defines the schema for all required configuration variables.
 * Using Zod ensures type safety and provides clear validation messages on startup.
 */
const envSchema = z.object({
  DATABASE_URL: z.string().url().optional(),
  JWT_SECRET: z.string().min(1).describe('Secret key for JWT token generation.'),
  SESSION_SECRET: z.string().min(1).describe('Secret key for session management.'),
  ADMIN_EMAIL: z.string().email().optional(),
  SITE_URL: z.string().url().default('https://localhost:3000'),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development')
})

/**
 * Loads and validates environment variables against the defined schema.
 * @returns A validated object containing all configuration values.
 */
export const loadConfig = () => {
  const rawEnv = process.env
  try {
    // Validate environment variables and cast them to the final type structure
    return envSchema.parse(rawEnv)
  } catch (error) {
    const message =
      error instanceof z.ZodError
        ? error.issues[0]?.message
        : error instanceof Error
          ? error.message
          : 'Unknown configuration validation error.'
    console.error('❌ Configuration Error:', message)
    process.exit(1) // Exit if critical variables are missing or invalid
  }
}

// Global config instance for easy access throughout the application
export const config = loadConfig()
