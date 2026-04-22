// Global
import axios from 'axios';
import type { NextApiRequest, NextApiResponse } from 'next';
import jssConfig from 'src/temp/config';

type MosquitoData = {
  validTimeUtc: number[];
  dayOfWeek: string[];
  indexValue: number[];
  rawIndexValue: number[];
  indexCategory: 'Minimal'[];
};

type ResponseData = {
  data?: string;
  message?: string;
  error?: string;
  apiResponse?: MosquitoData;
};

export default async function handler(req: NextApiRequest, res: NextApiResponse<ResponseData>) {
  const { latitude, longitude, apiURL, latLongMsg, failedToFetchMsg } = req.query;

  if (!latitude || !longitude) {
    return res.status(400).json({ error: latLongMsg?.toString() });
  }

  try {
    const apiResponse = await axios.get(apiURL as string, {
      params: {
        geocode: `${latitude},${longitude}`,
        format: 'json',
        apiKey: jssConfig.sitecoreWeatherCompanyForecastApiKey,
      },
    });

    res.status(200).json({ data: apiResponse.data });
  } catch (err) {
    res.status(500).json({ error: failedToFetchMsg?.toString() });
  }
}
