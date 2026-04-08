import httpClient from "@/lib/httpClient";

const AIRPORTS_URL = "https://toguro-app-prod.onfly.com/bff/destination/airports";

export interface AirportResult {
  id: string;
  code: string;
  name: string;
  type: "City" | "Airport";
  city: {
    name: string;
    countryCode: string;
    stateCode: string | null;
  };
  destinations?: AirportResult[];
}

interface AirportSearchResponse {
  data: AirportResult[];
}

export async function searchAirports(search: string): Promise<AirportResult[]> {
  if (!search || search.length < 2) return [];

  const { data } = await httpClient.get<AirportSearchResponse>(AIRPORTS_URL, {
    params: { lang: "pt-br", search },
  });

  return data.data;
}
