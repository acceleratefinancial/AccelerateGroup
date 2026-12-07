export const CLOUDCANNON_INBOX_KEY = "legacy-form-dry-resonance.cloudvent.net";
export const RECAPTCHA_SITE_KEY = "6LdRvU0UAAAAAHkimwczod9d6eUA3E0Uvbho7GcD";

export interface CloudCannonSubmitResult {
  ok: boolean;
  error?: string;
}

export async function submitToCloudCannon(
  fields: Record<string, string>,
  recaptchaToken: string | null
): Promise<CloudCannonSubmitResult> {
  if (!recaptchaToken) {
    return {
      ok: false,
      error: "Please complete the reCAPTCHA verification before submitting.",
    };
  }

  const formData = new FormData();
  formData.append("inbox_key", CLOUDCANNON_INBOX_KEY);
  formData.append("_gotcha", "");
  formData.append("g-recaptcha-response", recaptchaToken);

  for (const [key, value] of Object.entries(fields)) {
    if (value !== undefined && value !== null) {
      formData.append(key, value);
    }
  }

  try {
    const endpoint =
      typeof window !== "undefined" && window.location.pathname
        ? window.location.pathname
        : "/";

    const response = await fetch(endpoint, {
      method: "POST",
      body: formData,
    });

    if (response.ok) {
      return { ok: true };
    }

    if (response.status === 401) {
      return {
        ok: false,
        error:
          "reCAPTCHA verification failed or expired. Please tick the box again and resubmit.",
      };
    }

    return {
      ok: false,
      error:
        "We could not submit your form right now. Please try again or call us directly on (08) 8348 1000.",
    };
  } catch {
    return {
      ok: false,
      error:
        "Network error while sending your form. Please check your connection or call (08) 8348 1000.",
    };
  }
}
