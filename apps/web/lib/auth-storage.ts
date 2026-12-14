const TOKEN_KEY = "accesslens_token";
const USER_KEY =
    "accesslens_user";

export function saveToken(
    token: string
) {
    localStorage.setItem(
        TOKEN_KEY,
        token
    );
}

export function getToken() {
    return localStorage.getItem(
        TOKEN_KEY
    );
}

export function logout() {
    localStorage.removeItem(
        TOKEN_KEY
    );
}

export function saveUser(
    user: unknown
) {
    localStorage.setItem(
        USER_KEY,
        JSON.stringify(user)
    );
}

export function getUser() {
    const user =
        localStorage.getItem(
            USER_KEY
        );

    if (!user) {
        return null;
    }

    return JSON.parse(user);
}

export function isLoggedIn() {
    return !!localStorage.getItem(
        "accesslens_token"
    );
}