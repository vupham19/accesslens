import { Router, type Request, type Response } from "express";
import { comparePassword, hashPassword } from "../lib/auth.js";
import { signToken } from "../lib/jwt.js";
import { loginSchema, registerSchema } from "../schemas/auth-schema.js";
import {
    createRefreshToken,
    revokeRefreshToken,
    rotateRefreshToken,
} from "../services/refresh-token-service.js";
import { createUser, findUserByEmail } from "../services/user-service.js";

const router = Router();
const REFRESH_TOKEN_COOKIE = "accesslens_refresh";
const REFRESH_TOKEN_TTL_SECONDS = 30 * 24 * 60 * 60;

function getRefreshToken(req: Request) {
    const cookieHeader = req.headers.cookie;

    return cookieHeader
        ?.split(";")
        .map((cookie) => cookie.trim())
        .find((cookie) => cookie.startsWith(`${REFRESH_TOKEN_COOKIE}=`))
        ?.slice(REFRESH_TOKEN_COOKIE.length + 1);
}

function setRefreshTokenCookie(
    res: Response,
    token: string
) {
    const attributes = [
        `${REFRESH_TOKEN_COOKIE}=${token}`,
        "HttpOnly",
        "Path=/auth",
        `Max-Age=${REFRESH_TOKEN_TTL_SECONDS}`,
        `SameSite=${process.env.NODE_ENV === "production" ? "None" : "Lax"}`,
    ];

    if (process.env.NODE_ENV === "production") {
        attributes.push("Secure");
    }

    res.setHeader("Set-Cookie", attributes.join("; "));
}

function clearRefreshTokenCookie(res: Response) {
    const attributes = [
        `${REFRESH_TOKEN_COOKIE}=`,
        "HttpOnly",
        "Path=/auth",
        "Max-Age=0",
        "Expires=Thu, 01 Jan 1970 00:00:00 GMT",
        `SameSite=${process.env.NODE_ENV === "production" ? "None" : "Lax"}`,
    ];

    if (process.env.NODE_ENV === "production") {
        attributes.push("Secure");
    }

    res.setHeader("Set-Cookie", attributes.join("; "));
}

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

        const refreshToken =
            await createRefreshToken(user.id);
        setRefreshTokenCookie(res, refreshToken);

        return res.json({
            token: signToken(user.id),
            user: {
                id: user.id,
                email: user.email,
            },
        });
    }
);

router.post("/refresh", async (req, res) => {
    const token = getRefreshToken(req);

    if (!token) {
        clearRefreshTokenCookie(res);
        return res.status(401).json({ error: "Unauthorized" });
    }

    const rotated = await rotateRefreshToken(token);

    if (!rotated) {
        clearRefreshTokenCookie(res);
        return res.status(401).json({ error: "Unauthorized" });
    }

    setRefreshTokenCookie(res, rotated.token);
    return res.json({ token: signToken(rotated.userId) });
});

router.post("/logout", async (req, res) => {
    clearRefreshTokenCookie(res);

    const token = getRefreshToken(req);
    if (token) {
        await revokeRefreshToken(token);
    }

    return res.status(204).end();
});

export default router;