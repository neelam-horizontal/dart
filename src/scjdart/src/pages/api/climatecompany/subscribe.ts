// Global
import axios from 'axios';
import type { NextApiRequest, NextApiResponse } from 'next';

type ResponseData = {
  data?: string;
  message?: string;
  error?: string;
  locations?: Location[];
};

export default async function handler(req: NextApiRequest, res: NextApiResponse<ResponseData>) {
  const {
    apiURL,
    successURL,
    errorURL,
    emailAddress,
    countryCode,
    latitude,
    longitude,
    placeId,
    emailMsg,
    failedToFetchMsg,
    TermsAndConditions,
    captchaValue,
  } = req.query;

  if (!emailAddress || !apiURL) {
    return res.status(400).json({ error: emailMsg?.toString() });
  }

  try {
    const bodyFormData = new FormData();
    const rawData = {
      _successURL: successURL,
      _errorURL: errorURL,
      country_code: countryCode,
      latitude: latitude,
      longitude: longitude,
      place_id: placeId,
      Email_Address: emailAddress,
      Terms_and_Conditions: TermsAndConditions,
      'g-recaptcha-response': captchaValue,
    };

    Object.entries(rawData).map((value) => {
      if (value[1]) bodyFormData.append(value[0], value[1] as string);
    });

    const apiResponse = await axios.post(apiURL.toString(), bodyFormData);

    res.redirect(apiResponse.request.res.responseUrl);
  } catch (error) {
    res.status(500).json({ error: failedToFetchMsg?.toString() });
  }
}
