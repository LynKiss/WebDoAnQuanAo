export function toSearchString(
  currentParams: Record<string, string | undefined>,
  updates: Record<string, string | undefined>
) {
  const searchParams = new URLSearchParams();

  for (const [key, value] of Object.entries({
    ...currentParams,
    ...updates
  })) {
    if (value) {
      searchParams.set(key, value);
    }
  }

  const output = searchParams.toString();

  return output ? `?${output}` : "";
}
