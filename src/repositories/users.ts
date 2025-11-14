import { User } from '../../generated/prisma/client';
import { UserCreateInput } from '../../generated/prisma/models';

export interface IUsersRepository {
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  findAll(limit?: number, offset?: number): Promise<User[] | null>;
  count(): Promise<number>;
  create(data: UserCreateInput): Promise<User>;
  save(data: User): Promise<User>;
  delete(id: string): Promise<void>;
}
