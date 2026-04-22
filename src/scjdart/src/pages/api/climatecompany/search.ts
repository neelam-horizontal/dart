// Global
import axios from 'axios';
import type { NextApiRequest, NextApiResponse } from 'next';
import jssConfig from 'src/temp/config';

type Location = {
  address?: string;
  latitude: number;
  longitude: number;
};

type ResponseData = {
  data?: string;
  message?: string;
  error?: string;
  locations?: Location[];
};

export default async function handler(req: NextApiRequest, res: NextApiResponse<ResponseData>) {
  const {
    searchTerm,
    apiURL,
    countryCode,
    languageCountryCode,
    searchTermMsg,
    failedToFetchMsg,
    locationType,
  } = req.query;

  if (!searchTerm) {
    return res.status(400).json({ error: searchTermMsg?.toString() });
  }

  try {
    const apiResponse = await axios.get(apiURL as string, {
      params: {
        query: searchTerm,
        locationType: locationType,
        countryCode: countryCode,
        language: languageCountryCode,
        format: 'json', // will not change
        apiKey: jssConfig.sitecoreWeatherCompanySearchApiKey,
      },
    });

    // Transform the data as needed before sending it to the client
    const locations = apiResponse.data.location.address.map((address: Location, index: number) => ({
      address,
      latitude: apiResponse.data.location.latitude[index],
      longitude: apiResponse.data.location.longitude[index],
      postalCode: apiResponse.data.location.postalCode[index],
      displayName: apiResponse.data.location.displayName[index],
      placeId: apiResponse.data.location.placeId[index],
    }));

    res.status(200).json({ locations });
  } catch (error) {
    res.status(500).json({ error: failedToFetchMsg?.toString() });
  }
}
