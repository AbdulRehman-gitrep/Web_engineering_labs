import PropTypes from "prop-types";

export default function Card({ children, className = "" }) {
  return (
    <div
      className={[
        "rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800",
        className
      ].join(" ")}
    >
      {children}
    </div>
  );
}

Card.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string
};