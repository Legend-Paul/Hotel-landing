import styles from "./textarea.module.css";

export default function TextArea({
	id,
	label,
	placeholder,
	required = true,
	name,
	value,
	rows,
	onChange,
}) {
	return (
		<div className={styles["container"]}>
			<label htmlFor={id}>{label}</label>
			<textarea
				id={id}
				placeholder={placeholder}
				required={required}
				name={name}
				rows={rows}
				onChange={onChange}
			/>
		</div>
	);
}
