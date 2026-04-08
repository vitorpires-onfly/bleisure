import axios from "axios";
import { setAuthToken } from "@/lib/httpClient";

const AUTH_URL = "https://api.onfly.com.br/oauth/token";
const INTERNAL_TOKEN_URL = "https://api.onfly.com/auth/token/internal";

interface OAuthTokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  scope: string;
}

interface InternalTokenResponse {
  token: string;
}

export async function fetchAuthToken(clientId: string, clientSecret: string): Promise<OAuthTokenResponse> {
  const body = new URLSearchParams({
    grant_type: "client_credentials",
    scope: "*",
    client_id: clientId,
    client_secret: clientSecret,
  });

  const { data } = await axios.post<OAuthTokenResponse>(AUTH_URL, body.toString(), {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });

  return data;
}

export async function fetchInternalToken(bearerToken: string): Promise<InternalTokenResponse> {
  const { data } = await axios.get<InternalTokenResponse>(INTERNAL_TOKEN_URL, {
    headers: { "Authorization": `Bearer ${bearerToken}` },
  });

  setAuthToken(data.token);
  return data;
}
