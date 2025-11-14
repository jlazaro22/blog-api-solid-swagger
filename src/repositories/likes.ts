import { Like } from 'generated/prisma/client';
import {
  LikeCreateInput,
  LikeUncheckedCreateInput,
} from 'generated/prisma/models';

export interface ILikesRepository {
  findOne(blogId: string, userId: string): Promise<Like | null>;

  create(data: LikeUncheckedCreateInput): Promise<Like>;

  delete(id: string): Promise<void>;
}
