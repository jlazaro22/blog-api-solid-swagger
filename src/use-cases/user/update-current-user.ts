import { IUsersRepository } from '@/repositories/users';
import { User } from 'generated/prisma/client';
import { CustomError } from '../errors/custom-error';

interface IUpdateCurrentUserUseCaseRequest {
  userId: string;
  userData: {
    username?: string | undefined;
    email?: string | undefined;
    password?: string | undefined;
    firstName?: string | undefined;
    lastName?: string | undefined;
    website?: string | undefined;
    facebook?: string | undefined;
    instagram?: string | undefined;
    x?: string | undefined;
    youtube?: string | undefined;
    linkedin?: string | undefined;
  };
}

interface IUpdateCurrentUserUseCaseResponse {
  user: User;
}

export class UpdateCurrentUserUseCase {
  constructor(private usersRepository: IUsersRepository) {}

  async execute({
    userId,
    userData,
  }: IUpdateCurrentUserUseCaseRequest): Promise<IUpdateCurrentUserUseCaseResponse> {
    const {
      email,
      password,
      firstName,
      lastName,
      website,
      facebook,
      instagram,
      x,
      youtube,
      linkedin,
    } = userData;
    const user = await this.usersRepository.findById(userId);

    if (!user) {
      throw new CustomError({
        httpCode: 404,
        code: 'NotFoundError',
        message: 'User not found.',
      });
    }

    if (email) {
      const userExists = await this.usersRepository.findByEmail(email);

      if (userExists) {
        throw new CustomError({
          httpCode: 409,
          code: 'ConflictError',
          message: 'This email is already in use.',
        });
      }

      user.email = email;
    }

    if (password) user.password = password;
    if (firstName) user.firstName = firstName;
    if (lastName) user.lastName = lastName;
    if (website) user.website = website;
    if (facebook) user.facebook = facebook;
    if (instagram) user.instagram = instagram;
    if (x) user.x = x;
    if (youtube) user.youtube = youtube;
    if (linkedin) user.linkedin = linkedin;

    await this.usersRepository.save(user);

    return { user };
  }
}
