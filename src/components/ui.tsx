import React from "react";

// --- Custom Button Component ---
interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isPending?: boolean;
  isDisabled?: boolean;
  onPress?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", isPending, isDisabled, onPress, onClick, className = "", children, ...props }, ref) => {
    const handlePress = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (isPending || isDisabled) return;
      if (onPress) onPress(e);
      if (onClick) onClick(e);
    };

    // Styling definitions (rounded-xl for modern aesthetic)
    const baseStyle = "inline-flex items-center justify-center font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 disabled:opacity-50 disabled:pointer-events-none select-none rounded-xl cursor-pointer active:scale-[0.98]";
    
    const variants = {
      primary: "bg-brand text-white hover:bg-brand-hover shadow-sm shadow-brand/10",
      secondary: "bg-slate-100 text-slate-900 hover:bg-slate-200 dark:bg-zinc-800 dark:text-white dark:hover:bg-zinc-700",
      outline: "border border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-zinc-800 bg-transparent",
      ghost: "text-slate-700 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-zinc-800 dark:hover:text-white bg-transparent",
      danger: "bg-red-600 text-white hover:bg-red-700 shadow-sm",
    };

    const sizes = {
      sm: "h-9 px-4 text-xs",
      md: "h-11 px-5 text-sm",
      lg: "h-12 px-6 text-base",
    };

    return (
      <button
        ref={ref}
        onClick={handlePress}
        disabled={isPending || isDisabled || props.disabled}
        className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {isPending ? (
          <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : null}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

// --- Custom Input Component ---
type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", type = "text", ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        className={`w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-zinc-950 text-sm font-medium text-slate-700 dark:text-slate-350 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand shadow-sm placeholder-slate-400 dark:placeholder-slate-600 transition-colors ${className}`}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";
