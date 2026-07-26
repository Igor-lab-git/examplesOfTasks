export const API_STATUS_RESPONSE: Record<number, string> = {
    400: "Invalid request. Check the entered data..",
    401: "Invalid username or password.",
    403: "Access is denied.",
    404: "The user was not found.",
    409: "The user with this username already exists.",
    429: "There are too many requests. Try again later.",
    500: "Error on the server. Try again later.",
    502: "The server is temporarily unavailable. Try again later.",
    503: "The service is temporarily unavailable.",
}