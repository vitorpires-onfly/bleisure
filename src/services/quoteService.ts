import httpClient from "@/lib/httpClient";

const QUOTE_URL = "https://toguro-app-prod.onfly.com/bff/quote/create";

interface QuotePayload {
  owners: (null)[];
  flights: {
    departure: string;
    from: string;
    return: string;
    to: string;
    travelers: {
      birthday: string;
      travelerEntityId: string;
    }[];
  }[];
  groupFlights: boolean;
}

export async function createQuote(
  from: string,
  to: string,
  departure: string,
  returnDate: string
) {
  const payload: QuotePayload = {
    owners: [null],
    flights: [
      {
        departure,
        from,
        return: returnDate,
        to,
        travelers: [
          {
            birthday: "1995-07-04",
            travelerEntityId: "d749b9de-bb02-4908-82ee-33650a9c87a1",
          },
        ],
      },
    ],
    groupFlights: true,
  };

  const { data } = await httpClient.post(QUOTE_URL, payload);
  return data;
}
