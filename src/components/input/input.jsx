import styles from "./input.module.css";

export default function Input({
	id,
	type = "text",
	label,
	placeholder,
	required,
	name,
	minLength,
	maxLength,
}) {
	return (
		<div className={styles["container"]}>
			<label htmlFor={id}>{label}</label>
			<input
				id={id}
				type={type}
				placeholder={placeholder}
				required={required}
				name={name}
				minLength={minLength}
				maxLength={maxLength}
			/>
		</div>
	);
}
