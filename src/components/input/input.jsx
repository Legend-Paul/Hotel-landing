import styles from "./input.module.css";

export default function Input({
	id,
	type = "text",
	label,
	placeholder,
	required = true,
	name,
	min,
	max,
	minLength,
	maxLength,
	onChange,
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
				min={min}
				max={max}
				minLength={minLength}
				maxLength={maxLength}
				onChange={onChange}
			/>
		</div>
	);
}
