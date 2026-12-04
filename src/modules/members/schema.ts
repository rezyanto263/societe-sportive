import { GENDER, ROLE } from '@/modules/auth/constants';
import { AuthSchema } from '@/modules/auth/schema';
import z from 'zod';

export class MembersSchema {
  static create = AuthSchema.signUp.extend({
    role: z.enum([ROLE.ORGANIZER, ROLE.PLAYER]),
  });

  static searchParams = z.object({
    keyword: z.string().max(100).optional(),
    gender: z.enum([GENDER.MALE, GENDER.FEMALE]).optional(),
    role: z.enum([ROLE.ORGANIZER, ROLE.PLAYER]).optional(),
    page: z.coerce.number().int().positive().optional().default(1),
    limit: z
      .union([z.literal(10), z.literal(25), z.literal(50), z.literal(100)])
      .optional()
      .default(10),
  });
}
