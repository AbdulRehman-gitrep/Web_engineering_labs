import PropTypes from "prop-types";

export default function FieldError({ message }) {
  if (!message) return null;
  return <p className="mt-1 text-sm text-rose-600 dark:text-rose-400">{message}</p>;
}

FieldError.propTypes = {
  message: PropTypes.string
};