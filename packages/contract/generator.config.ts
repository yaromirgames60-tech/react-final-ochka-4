import { defineConfig } from "typed-openapi";

export default defineConfig({
    output: "./types/openapi.ts",
    runtime: "zod",
    validation: "strict",
    validateSide: "both",
    // defaultFetcher: "./api-client.ts",
    // tanstack: "./tanstack-query.ts",
    schemasOnly: true,
    includeClient: false,
    transformDates: true,
    format: true,
    openapi: {
        additionalPropertiesDefault: true
    },
});