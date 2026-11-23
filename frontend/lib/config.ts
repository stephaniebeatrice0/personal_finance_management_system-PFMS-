export const API_URL = process.env.API_URL ?? 'http://localhost:8000/api';

interface ApiConfig {
    CORE_URL: string;
}

interface Config {
    api: ApiConfig;
}

const config: Config = {
  api: {
   
    CORE_URL: "http://localhost:8000/api",
  },
};

export default config;