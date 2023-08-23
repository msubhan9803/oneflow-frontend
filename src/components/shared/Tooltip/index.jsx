import clsx from "clsx";
import styles from "./Tooltip.module.css";

const Tooltip = ({ text, children, className, ...rest }) => {
  return (
    <div className={clsx(styles["tooltip-container"], className)} {...rest}>
      <div className={styles["tooltip-trigger"]}>{children}</div>
      <div className={styles["tooltip"]}>{text}</div>
    </div>
  );
};

export default Tooltip;
