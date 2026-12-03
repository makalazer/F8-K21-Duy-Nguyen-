import { number } from "zod";

export default class ApiError extends Error {
    public status: number;
    public errors: null | Record<string, unknown>;
    constructor(status: number = 500, message: string, errors = null) {
        super(message);
        this.status = status;
        this.errors = errors;
        // TODO: gán statusCode và errors
    }
}
