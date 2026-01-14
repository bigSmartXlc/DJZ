import type { User } from "../lib/user";

export default defineEventHandler(async (event) => {
  try {
    const user = await getUserFromSession(event);
    if (user) {
      event.context.user = user;
    }
  } catch (error) {
    console.error('Session middleware error:', error);
  }
});

declare module "h3" {
  interface H3EventContext {
    user?: User;
  }
}
