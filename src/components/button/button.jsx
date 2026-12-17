import styles from "./button.module.css";

export default function Button({
	text,
	type = "button",
	className = "",
	ariaLabel = "",
	ariaExpanded = "",
	ariaControls,
	onClick,
}) {
	return (
		<button
			className={`${styles["btn"]} ${styles[className]}`}
			type={type}
			onClick={onClick}
			aria-label={ariaLabel}
			aria-expanded={ariaExpanded}
			aria-controls={ariaControls}
		>
			{text}
		</button>
	);
}
