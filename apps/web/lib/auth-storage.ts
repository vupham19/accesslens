const TOKEN_KEY = "accesslens_token";
const USER_KEY =
    "accesslens_user";
const AUTH_CHANGE_EVENT = "accesslens:auth-change";

function notifyAuthChange() {
    if (typeof window !== "undefined") {
        window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
    }
}

export function saveToken(
    token: string
) {
    localStorage.setItem(
        TOKEN_KEY,
        token
    );
    notifyAuthChange();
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
    localStorage.removeItem(
        USER_KEY
    );
    notifyAuthChange();
}

export function clearAuth() {
    logout();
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
    return !!getToken();
}

export function subscribeAuthState(
    onChange: () => void
) {
    if (typeof window === "undefined") {
        return () => {};
    }

    window.addEventListener(AUTH_CHANGE_EVENT, onChange);
    window.addEventListener("storage", onChange);

    return () => {
        window.removeEventListener(AUTH_CHANGE_EVENT, onChange);
        window.removeEventListener("storage", onChange);
    };
}