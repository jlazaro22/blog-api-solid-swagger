import { Comment } from 'generated/prisma/client';
import { CommentUncheckedCreateInput } from 'generated/prisma/models';

export interface ICommentsRepository {
  findAllByBlogId(blogId: string): Promise<Comment[] | null>;
  findById(id: string): Promise<Comment | null>;
  create(data: CommentUncheckedCreateInput): Promise<Comment>;
  delete(id: string): Promise<void>;
}
