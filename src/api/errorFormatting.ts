const stringifyResponseBody = (responseBody: unknown): string => {
  if (responseBody == null) {
    return 'No response body';
  }

  if (typeof responseBody === 'string') {
    return responseBody;
  }

  try {
    return JSON.stringify(responseBody);
  } catch {
    return String(responseBody);
  }
};

export const formatResponseBodyForUi = (
  responseBody: unknown,
  maxLength = 220,
): string => {
  const serialized = stringifyResponseBody(responseBody);

  if (serialized.length <= maxLength) {
    return serialized;
  }

  return `${serialized.slice(0, maxLength).trimEnd()}...`;
};
