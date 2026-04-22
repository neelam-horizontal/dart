// This helper was created when sitecore was not returning local.
type objectTypes = {
  id: string;
  name: string;
  url: string;
  source_id?: string;
}[];

const setLanguageFilter = (objects: objectTypes, languageCode: string | undefined) => {
  const lowercaseLanguageCode = languageCode && languageCode.toLowerCase();
  const forbiddenLanguageCodes = ['en', 'en-us', 'es-us'];

  if (lowercaseLanguageCode === 'en') {
    const filteredObjects = objects.filter((obj) => {
      const urlParts = obj.url.split('/');
      const containsForbiddenCode = forbiddenLanguageCodes.some((forbiddenCode) =>
        urlParts.some((part) => part.toLowerCase() === forbiddenCode)
      );
      return !containsForbiddenCode;
    });
    return filteredObjects;
  } else {
    const filteredObjects = objects.filter((obj) => {
      const urlParts = obj.url.split('/');
      const urlLanguageCode = urlParts.find((part) => part.toLowerCase() === lowercaseLanguageCode);
      return urlLanguageCode !== undefined;
    });
    return filteredObjects;
  }
};

export default setLanguageFilter;
