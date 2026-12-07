"use client";

import { useState } from "react";
import {
  type FieldPath,
  type FieldValues,
  type Resolver,
  useForm,
} from "react-hook-form";

export type FormField<T extends FieldValues> = {
  name: FieldPath<T>;
  type: "text" | "number" | "date" | "select";
  label?: string;
  placeholder?: string;
  options?: readonly (string | { label: string; value: string })[];
};

type DynamicFormProps<
  TInput extends FieldValues,
  TOutput extends FieldValues = TInput,
> = {
  fields: readonly FormField<TInput>[];
  resolver: Resolver<TInput, unknown, TOutput>;
  onSubmit: (data: TOutput) => void | Promise<void>;
  submitLabel?: string;
  submitErrorMessage?: string;
  className?: string;
};

export default function DynamicForm<
  TInput extends FieldValues,
  TOutput extends FieldValues = TInput,
>({
  fields,
  resolver,
  onSubmit,
  submitLabel = "Submit",
  submitErrorMessage = "Unable to submit the form. Please try again.",
  className = "",
}: DynamicFormProps<TInput, TOutput>) {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const {
    register,
    watch,
    getFieldState,
    formState: { isSubmitting },
    handleSubmit,
    reset,
  } = useForm<TInput, unknown, TOutput>({ resolver });

  async function submitForm(data: TOutput) {
    try {
      await onSubmit(data);
      setSubmitError(null);
      reset();
    } catch {
      setSubmitError(submitErrorMessage);
    }
  }

  return (
    <form
      className={`flex w-full flex-col gap-3 ${className}`}
      noValidate
      onSubmit={handleSubmit(submitForm)}
    >
      {fields.map((field) => {
        const error = getFieldState(field.name).error?.message;
        const hasDateValue = field.type === "date" && Boolean(watch(field.name));

        return (
          <div className="flex w-full flex-col gap-1" key={field.name}>
            {field.label && (
              <label htmlFor={field.name} className="text-sm font-medium">
                {field.label}
              </label>
            )}

            {field.type === "date" ? (
              <div className="group relative w-full">
                {field.placeholder && !hasDateValue && (
                  <span
                    className="pointer-events-none p-5 absolute top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:hidden"
                    style={{ insetInlineStart: "0.75rem" }}
                  >
                    {field.placeholder}
                  </span>
                )}
                <input
                  id={field.name}
                  aria-invalid={Boolean(error)}
                  className={`w-full rounded-lg border border-gray-300 bg-white p-2 ${
                    hasDateValue
                      ? "text-gray-900"
                      : "text-transparent focus:text-gray-900"
                  }`}
                  style={{ paddingInlineEnd: "2.5rem" }}
                  type="date"
                  {...register(field.name)}
                />
              </div>
            ) : field.type === "select" ? (
              <select
                id={field.name}
                aria-invalid={Boolean(error)}
                className="w-full rounded-lg border border-gray-300 bg-white p-2 text-gray-900"
                defaultValue=""
                {...register(field.name)}
              >
                <option value="" disabled>
                  {field.placeholder ?? "Select an option"}
                </option>
                {field.options?.map((option) => {
                  const value = typeof option === "string" ? option : option.value;
                  const label = typeof option === "string" ? option : option.label;

                  return (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  );
                })}
              </select>
            ) : (
              <input
                id={field.name}
                aria-invalid={Boolean(error)}
                className="w-full rounded-lg border border-gray-300 bg-white p-2 text-gray-900"
                type={field.type}
                placeholder={field.placeholder}
                {...register(
                  field.name,
                  field.type === "number" ? { valueAsNumber: true } : undefined,
                )}
              />
            )}

            {error && <p className="m-0 text-sm text-red-600">{String(error)}</p>}
          </div>
        );
      })}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-xl bg-teal-600 px-4 py-3 font-semibold text-white hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitLabel}
      </button>
      {submitError && (
        <p role="alert" className="m-0 text-sm text-red-600">
          {submitError}
        </p>
      )}
    </form>
  );
}
