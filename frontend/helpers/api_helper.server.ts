import "server-only";
import { getAccessToken } from "@/lib/session";
import { APIClient } from "./api_helper";

export const serverApi = new APIClient(getAccessToken, process.env.API_URL);
