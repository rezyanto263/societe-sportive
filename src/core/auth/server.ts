import 'server-only';
import { APIError, betterAuth } from 'better-auth';
import { admin, customSession, phoneNumber } from 'better-auth/plugins';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import db from '@/core/database';
import * as schema from '@/core/database/schema';
import { nextCookies } from 'better-auth/next-js';
import { ac, organizer, player } from '../config/permission';

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL!,
  basePath: '/api/v1/auth',
  database: drizzleAdapter(db, { provider: 'pg', schema: schema }),

  advanced: {
    database: {
      generateId: () => crypto.randomUUID(),
    },
  },

  socialProviders: {
    google: {
      prompt: 'select_account',
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },

  plugins: [
    customSession(async ({ user, session }) => {
      const userData = await db.query.users.findFirst({
        with: { avatar: true },
        where: { id: { eq: user.id } },
      });

      if (!userData) throw new APIError('UNAUTHORIZED');

      return {
        user: {
          ...user,
          ...userData,
          avatar: userData.avatar ?? null,
        },
        session,
      };
    }),

    admin({ ac, roles: { player, organizer }, defaultRole: 'player' }),

    phoneNumber({
      sendOTP: async ({ phoneNumber, code }) => {
        console.log(`The code OTP for ${phoneNumber} is ${code}`);
      },

      sendPasswordResetOTP: async ({ phoneNumber, code }) => {
        console.log(`The code OTP for ${phoneNumber} is ${code}`);
      },

      signUpOnVerification: {
        getTempEmail: (phoneNumber) => {
          return `${phoneNumber}@phone.local`;
        },
      },
    }),

    nextCookies(),
  ],

  user: {
    modelName: 'users',
    additionalFields: {
      phoneNumber: {
        type: 'string',
        required: false,
      },
      role: {
        type: 'string',
        required: true,
      },
      gender: {
        type: 'string',
        required: true,
      },
      avatarId: {
        type: 'string',
        required: false,
      },
    },
  },
  session: { modelName: 'sessions' },
  account: { modelName: 'accounts' },
  verification: { modelName: 'verifications' },
});
