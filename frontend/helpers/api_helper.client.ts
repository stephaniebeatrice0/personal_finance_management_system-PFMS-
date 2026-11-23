import { getSession } from "next-auth/react";
import { APIClient } from "./api_helper";

export const clientApi = new APIClient(async () => {
  const session = await getSession();
  return session?.accessToken ?? null;
}, process.env.NEXT_PUBLIC_API_URL);