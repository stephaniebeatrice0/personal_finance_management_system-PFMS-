import axios, { AxiosRequestConfig } from "axios";
import { getSession } from "next-auth/react";
import config from "../lib/config";
import { getAccessToken } from "../lib/session";

const { api } = config;

axios.defaults.headers.common["Content-Type"] = "application/json";

axios.interceptors.response.use(
  (response) => {
    if (response.config.responseType === "blob") {
      return response;
    }
    return response.data || response;
  },
  (error) => {
    let message: string;

    if (error.response) {
      const { status } = error.response;

      switch (status) {
        case 500:
          message = "Internal Server Error";
          break;
        case 401:
          message = "Invalid credentials";
          break;
        case 404:
          message = "Sorry! The data you are looking for could not be found";
          break;
        default:
          message =
            error.response.data?.message || error.message || "Unexpected Error";
      }
    } else {
      message = error.message || "Network Error";
    }

    return Promise.reject(message);
  },
);

class APIClient {
  private async getBearerToken(): Promise<string | null> {
    const token = await getAccessToken();
    return `Bearer ${token}`;
  }

  private async setAuthHeader() {
    axios.defaults.headers.common["Authorization"] =
      await this.getBearerToken();
  }

  async get(
    url: string,
    params?: Record<string, any>,
    responseType: AxiosRequestConfig["responseType"] = "json",
  ): Promise<any> {
    await this.setAuthHeader();
    return axios.get(url, { params, responseType });
  }

  async create(
    url: string,
    data: any,
    params?: Record<string, any>,
  ): Promise<any> {
    await this.setAuthHeader();
    return axios.post(url, data, { params });
  }

  async update(url: string, data: any): Promise<any> {
    await this.setAuthHeader();
    return axios.patch(url, data);
  }

  async put(url: string, data: any): Promise<any> {
    await this.setAuthHeader();
    return axios.put(url, data);
  }

  async delete(url: string, config?: AxiosRequestConfig): Promise<any> {
    await this.setAuthHeader();
    return axios.delete(url, config);
  }
}

export { APIClient };
