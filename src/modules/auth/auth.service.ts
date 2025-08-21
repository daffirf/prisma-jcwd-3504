import { sign } from "jsonwebtoken";
import { User } from "../../generated/prisma";
import { ApiError } from "../../utils/api-error";
import { MailService } from "../mail/mail.service";
import { PrismaService } from "../prisma/prisma.service";
import { hash } from "bcrypt";

export class AuthService {
  private prisma: PrismaService;
  private mailService: MailService

  constructor() {
    this.prisma = new PrismaService();
    this.mailService = new MailService();
  }

  forgotPassword = async (body: Pick<User, "email">) => {
  }

  resetPassword = async (body: Pick<User, "password">, authUserId: number) => {
    const user = await this.prisma.user.findUnique({
      where: { id: authUserId },
    });

    if (!user) {
      throw new ApiError("Account not found!", 400);
    }

    const hashedPassword = await hash(body.password, 10);

    await this.prisma.user.update({
      where: { id: authUserId },
      data: { password: hashedPassword },
    });

    return { message: "Reset password success" };
 
  };
}