import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import type { ZodError } from "zod";

export function applyZodErrors<TFieldValues extends FieldValues>(
  error: ZodError<TFieldValues>,
  setError: UseFormSetError<TFieldValues>
) {
  for (const issue of error.issues) {
    const fieldName = issue.path[0];

    if (typeof fieldName === "string") {
      setError(fieldName as Path<TFieldValues>, {
        type: "manual",
        message: issue.message
      });
    }
  }
}
