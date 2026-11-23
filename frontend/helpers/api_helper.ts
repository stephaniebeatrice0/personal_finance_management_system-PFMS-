import axios, { AxiosInstance, AxiosRequestConfig, isAxiosError } from "axios";

export class ApiError extends Error {
  status?: number;
  errors?: Record<string, string[]>;
  constructor(
    message: string,
    status?: number,
    errors?: Record<string, string[]>,
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

export type TokenGetter = () => Promise<string | null>;

function toApiError(error: unknown): ApiError {
  if (!isAxiosError(error)) {
    return new ApiError(
      error instanceof Error ? error.message : "Unexpected Error",
    );
  }
  if (!error.response) return new ApiError(error.message || "Network Error");

  const { status, data } = error.response;
  let message: string;
  switch (status) {
    case 500:
      message = "Internal Server Error";
      break;
    case 401:
      message = "Session expired. Please sign in again.";
      break;
    case 404:
      message = "Sorry! The data you are looking for could not be found";
      break;
    default:
      message = data?.message || error.message || "Unexpected Error";
  }
  return new ApiError(message, status, data?.errors);
}

export class APIClient {
  private client: AxiosInstance;
  private async run<T>(request: Promise<unknown>): Promise<T> {
    return (await request) as T;
  }
  constructor(
    private getToken: TokenGetter,
    baseURL?: string,
  ) {
    this.client = axios.create({
      baseURL,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });

    this.client.interceptors.response.use(
      (response) => {
        if (response.config.responseType === "blob") return response;
        return (response.data ?? response) as any;
      },
      (error) => {
        const apiError = toApiError(error);
        if (apiError.status === 401 && typeof window !== "undefined") {
          window.dispatchEvent(new Event("auth:expired"));
        }
        return Promise.reject(apiError);
      },
    );
  }

  private async withAuth(
    config: AxiosRequestConfig = {},
  ): Promise<AxiosRequestConfig> {
    const token = await this.getToken();
    return {
      ...config,
      headers: {
        ...config.headers,
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    };
  }

  async get<T = any>(
    url: string,
    params?: Record<string, any>,
    responseType: AxiosRequestConfig["responseType"] = "json",
  ): Promise<T> {
    return this.run<T>(
      this.client.get(url, await this.withAuth({ params, responseType })),
    );
  }

  async create<T = any>(
    url: string,
    data?: any,
    params?: Record<string, any>,
  ): Promise<T> {
    return this.run<T>(
      this.client.post(url, data, await this.withAuth({ params })),
    );
  }

  async update<T = any>(url: string, data?: any): Promise<T> {
    return this.run<T>(this.client.patch(url, data, await this.withAuth()));
  }

  async put<T = any>(url: string, data?: any): Promise<T> {
    return this.run<T>(this.client.put(url, data, await this.withAuth()));
  }

  async delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    return this.run<T>(this.client.delete(url, await this.withAuth(config)));
  }
}
