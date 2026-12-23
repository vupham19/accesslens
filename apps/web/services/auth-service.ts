const API_URL = process.env.NEXT_PUBLIC_API_URL;

const SERVICE_UNAVAILABLE_MESSAGE =
  "The service is temporarily unavailable. Please try again later.";
const NETWORK_ERROR_MESSAGE =
  "Unable to connect to the service. Please check your connection and try again.";

class AuthServiceError extends Error {
  constructor(
    message: string,
    readonly status?: number
  ) {
    super(message);
    this.name = "AuthServiceError";
  }
}

interface LoginResponse {
  token: string;
  user: unknown;
}

function isLoginResponse(data: unknown): data is LoginResponse {
  return (
    typeof data === "object" &&
    data !== null &&
    "token" in data &&
    typeof data.token === "string" &&
    "user" in data
  );
}

function isJsonContentType(contentType: string | null) {
  const mediaType = contentType?.split(";")[0]?.trim().toLowerCase();
  return mediaType === "application/json" || mediaType?.endsWith("+json") === true;
}

function getFallbackMessage(status: number, fallbackMessage: string) {
  return status >= 500 ? SERVICE_UNAVAILABLE_MESSAGE : fallbackMessage;
}

function getApiError(data: unknown) {
  if (
    typeof data === "object" &&
    data !== null &&
    "error" in data &&
    typeof data.error === "string" &&
    data.error.trim()
  ) {
    return data.error;
  }

  return null;
}

async function requestAuth(
  path: string,
  options: RequestInit,
  fallbackMessage: string
): Promise<{ data: unknown; status: number }> {
  let response: Response;

  try {
    response = await fetch(`${API_URL}${path}`, options);
  } catch {
    throw new AuthServiceError(NETWORK_ERROR_MESSAGE);
  }

  const status = response.status;
  const responseFallback = getFallbackMessage(status, fallbackMessage);

  if (!isJsonContentType(response.headers.get("content-type"))) {
    throw new AuthServiceError(
      response.ok ? fallbackMessage : responseFallback,
      status
    );
  }

  let data: unknown;

  try {
    data = await response.json();
  } catch {
    throw new AuthServiceError(responseFallback, status);
  }

  if (!response.ok) {
    throw new AuthServiceError(
      status < 500 ? getApiError(data) ?? responseFallback : responseFallback,
      status
    );
  }

  return { data, status };
}

export async function registerUser(
  email: string,
  password: string
) {
  const { data } = await requestAuth(
    "/auth/register",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    },
    "Registration failed. Please try again."
  );

  return data;
}

export async function logoutUser() {
  const response = await fetch(
    `${API_URL}/auth/logout`,
    {
      method: "POST",
      credentials: "include",
    }
  );

  if (!response.ok) {
    throw new Error("Logout failed");
  }
}

export async function loginUser(
  email: string,
  password: string
) {
  const { data, status } = await requestAuth(
    "/auth/login",
    {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    },
    "Login failed. Please try again."
  );

  if (!isLoginResponse(data)) {
    throw new AuthServiceError(
      "Login failed. Please try again.",
      status
    );
  }

  return data;
}
