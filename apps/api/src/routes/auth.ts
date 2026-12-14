import { Router } from "express";
import {
    registerSchema,
} from "../schemas/auth-schema.js";

import {
    createUser,
    findUserByEmail,
} from "../services/user-service.js";

import {
    hashPassword,
} from "../lib/auth.js";

import {
    loginSchema,
} from "../schemas/auth-schema.js";

import {
    comparePassword,
} from "../lib/auth.js";

import {
    signToken,
} from "../lib/jwt.js";

const router = Router();

router.post(
    "/register",
    async (req, res) => {
        const parsed =
            registerSchema.safeParse(
                req.body
            );

        if (!parsed.success) {
            return res.status(400).json({
                error: "Invalid data",
            });
        }

        const existingUser =
            await findUserByEmail(
                parsed.data.email
            );

        if (existingUser) {
            return res.status(409).json({
                error: "User already exists",
            });
        }

        const password =
            await hashPassword(
                parsed.data.password
            );

        const user =
            await createUser(
                parsed.data.email,
                password
            );

        return res.status(201).json({
            id: user.id,
            email: user.email,
        });
    }
);

router.post(
    "/login",
    async (req, res) => {
        const parsed =
            loginSchema.safeParse(
                req.body
            );

        if (!parsed.success) {
            return res.status(400).json({
                error: "Invalid data",
            });
        }

        const user =
            await findUserByEmail(
                parsed.data.email
            );

        if (!user) {
            return res.status(401).json({
                error: "Invalid credentials",
            });
        }

        const passwordMatches =
            await comparePassword(
                parsed.data.password,
                user.password
            );

        if (!passwordMatches) {
            return res.status(401).json({
                error: "Invalid credentials",
            });
        }

        const token =
            signToken(user.id);

        return res.json({
            token,
            user: {
                id: user.id,
                email: user.email,
            },
        });
    }
);

export default router;