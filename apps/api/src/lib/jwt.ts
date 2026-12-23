import jwt from "jsonwebtoken";

const SECRET =
    process.env.JWT_SECRET!;

export function signToken(
    userId: string
) {
    return jwt.sign(
        {
            userId,
        },
        SECRET,
        {
            expiresIn: "15m",
        }
    );
}

export function verifyToken(
    token: string
) {
    return jwt.verify(
        token,
        SECRET
    );
}