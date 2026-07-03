import prisma from "@school/db";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { RegisterInput } from "@school/shared";

import { authRepository, AuthRepository } from "./auth.repository.js";
import { ApiError } from "@/infrastructure/errors/ApiError.js";
import config from "@/config/index.js";

export class AuthService {
  static async register(data: RegisterInput) {
    // Check if user exists
    const existingUser = await authRepository.findByInput(data.email);

    if (existingUser) {
      throw new ApiError(409, "User already exists");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(data.password, 10);

    // Create user
    const user = await authRepository.create(
      {
        email: data.email,
        password: hashedPassword,
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.phone,
        role: data.role as any,
      }
    );

    // Generate token
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      config.JWT_SECRET,
      { expiresIn: config.JWT_EXPIRY }
    );

    return { token, user };
  }

  static async login(email: string, password: string) {
    // Find user
    const user = await authRepository.findByInput(email);

    if (!user) {
      throw new ApiError(401, "Invalid email or password");
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new ApiError(401, "Invalid email or password");
    }

    // Generate token
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      config.JWT_SECRET,
      { expiresIn: config.JWT_EXPIRY }
    );

    return { token, user };
  }

  static async getProfile(userId: string) {
    const user = await authRepository.getProfileById(userId)

    if (!user) {
      throw new ApiError(404, "User not found");
    }

    return user;
  }
}