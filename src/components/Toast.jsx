import PropTypes from "prop-types";

/**
 * Tiny, non-invasive toast-like banner for success/error messages.
 * Keep it simple.
 */
export default function Toast({ variant = "info", message }) {
  if (!message) return null;

  const styles = {
    info: "bg-sky-50 text-sky-900 ring-sky-200 dark:bg-sky-950/40 dark:text-sky-100 dark:ring-sky-900",
    success:
      "bg-emerald-50 text-emerald-900 ring-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-100 dark:ring-emerald-900",
    error: "bg-rose-50 text-rose-900 ring-rose-200 dark:bg-rose-950/40 dark:text-rose-100 dark:ring-rose-900"
  };

  return (
    <div className={["rounded-xl p-3 text-sm ring-1", styles[variant]].join(" ")}>
      {message}
    </div>
  );
}

Toast.propTypes = {
  variant: PropTypes.oneOf(["info", "success", "error"]),
  message: PropTypes.string
};