import { forwardRef, InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: ReactNode;
  error?: string;
  hint?: ReactNode;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, className = "", id, ...props }, ref) => {
    const inputId = id || label?.toString().toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="text-sm font-bold text-text">
            {label}
          </label>
        )}
        <input
          id={inputId}
          ref={ref}
          className={`mt-2 h-12 w-full rounded-2xl border bg-card px-4 text-base text-text outline-none transition placeholder:text-text-subtle focus:border-primary focus:ring-4 focus:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-60 ${
            error
              ? "border-destructive focus:border-destructive focus:ring-destructive/10"
              : "border-border"
          } ${className}`}
          {...props}
        />
        {hint && !error && (
          <p className="mt-2 text-xs font-medium text-text-subtle">{hint}</p>
        )}
        {error && <p className="mt-2 text-sm font-semibold text-destructive">{error}</p>}
      </div>
    );
  },
);

Input.displayName = "Input";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: ReactNode;
  error?: string;
  hint?: ReactNode;
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, hint, className = "", id, ...props }, ref) => {
    const textareaId = id || label?.toString().toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={textareaId} className="text-sm font-bold text-text">
            {label}
          </label>
        )}
        <textarea
          id={textareaId}
          ref={ref}
          className={`mt-2 w-full resize-y rounded-2xl border bg-card px-4 py-3 text-base text-text outline-none transition placeholder:text-text-subtle focus:border-primary focus:ring-4 focus:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-60 ${
            error
              ? "border-destructive focus:border-destructive focus:ring-destructive/10"
              : "border-border"
          } ${className}`}
          {...props}
        />
        {hint && !error && (
          <p className="mt-2 text-xs font-medium text-text-subtle">{hint}</p>
        )}
        {error && <p className="mt-2 text-sm font-semibold text-destructive">{error}</p>}
      </div>
    );
  },
);

Textarea.displayName = "Textarea";
