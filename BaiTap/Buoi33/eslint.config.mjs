import eslint from "@eslint/js";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";
import globals from "globals";

export default defineConfig(
    { ignores: ["dist", "node_modules"] },

    eslint.configs.recommended,

    tseslint.configs.recommended,

    {
        languageOptions: {
            globals: globals.node,
        },
        rules: {
            "no-console": "off",
            eqeqeq: "error", // bắt buộc dùng === thay vì ==
            "prefer-const": "error",
            "@typescript-eslint/no-unused-vars": [
                "warn",
                { argsIgnorePattern: "^_" }, // biến bắt đầu bằng _ thì không báo
            ],
        },
    },
);
