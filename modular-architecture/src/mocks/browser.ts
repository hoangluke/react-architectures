import { setupWorker } from "msw/browser";
import { handlers } from "./handlers";

export const worker = setupWorker(...handlers);

// MSW v2 requires the service worker to be in the public directory
// Run: npx msw init public/ --save

