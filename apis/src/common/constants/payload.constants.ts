/** User-safe copy when the request body or upload exceeds server limits. */
export const PAYLOAD_TOO_LARGE_USER_MESSAGE =
  'The image or request is too large. Please use a screenshot under 2 MB, or compress the image before uploading.';

export const OUTREACH_ERROR_BODY = {
  success: false as const,
  error: true as const,
  data: { templates: [] as string[] },
};
