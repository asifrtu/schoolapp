import bcrypt from "bcryptjs";

import jwt from "jsonwebtoken";

import { RegisterInput }
from "@school/shared";

import config from "@/config/index.js";

import { authRepository }
from "./auth.repository.js";

import { ApiError }
from "@/infrastructure/errors/ApiError.js";

import { HTTP_STATUS }
from "@/infrastructure/http/http-status.js";

import { ERROR_CODES }
from "@/infrastructure/errors/error.codes.js";

import { ERROR_MESSAGES }
from "@/infrastructure/errors/error.messages.js";

// ======================================================
// AUTH SERVICE
// ======================================================

export class AuthService {

  // ====================================================
  // REGISTER
  // ====================================================

  static async register(
    data: RegisterInput
  ) {

    const existingUser =
      await authRepository.findByEmail(
        data.email
      );

    if (existingUser) {

      throw new ApiError(
        HTTP_STATUS.CONFLICT,

        ERROR_CODES.USER_ALREADY_EXISTS,

        ERROR_MESSAGES.USER_ALREADY_EXISTS
      );
    }

    const hashedPassword =
      await bcrypt.hash(
        data.password,
        10
      );

    const user =
      await authRepository.create({
        ...data,

        password:
          hashedPassword,
      });

    const token =
      this.generateToken(user);

    return {
      token,
      user,
    };
  }

  // ====================================================
  // LOGIN
  // ====================================================

  static async login(
    email: string,
    password: string
  ) {

    const user =
      await authRepository.findByEmail(
        email
      );

    if (!user) {

      throw new ApiError(
        HTTP_STATUS.UNAUTHORIZED,

        ERROR_CODES.INVALID_CREDENTIALS,

        ERROR_MESSAGES.INVALID_CREDENTIALS
      );
    }

    const isPasswordValid =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!isPasswordValid) {

      throw new ApiError(
        HTTP_STATUS.UNAUTHORIZED,

        ERROR_CODES.INVALID_CREDENTIALS,

        ERROR_MESSAGES.INVALID_CREDENTIALS
      );
    }

    const token =
      this.generateToken(user);

    return {
      token,
      user,
    };
  }

  // ====================================================
  // PROFILE
  // ====================================================

  static async getProfile(
    userId: string
  ) {

    const user =
      await authRepository.getProfileById(
        userId
      );

    if (!user) {

      throw new ApiError(
        HTTP_STATUS.NOT_FOUND,

        ERROR_CODES.USER_NOT_FOUND,

        ERROR_MESSAGES.USER_NOT_FOUND
      );
    }

    return user;
  }

  // ====================================================
  // GENERATE JWT
  // ====================================================

  private static generateToken(
    user: any
  ) {

    return jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
      },

      config.JWT_SECRET,

      {
        expiresIn:
          config.JWT_EXPIRY,
      }
    );
  }
}