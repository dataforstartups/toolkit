/// <reference types="@cloudflare/workers-types" />
// For Cloudflare Workers, env is accessed via cloudflare:workers module
// cloudflare-env.d.ts infers binding types from the Alchemy stack.
export { env as ENV } from "cloudflare:workers";
