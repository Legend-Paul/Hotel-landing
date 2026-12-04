import styles from "./header.module.css";

export default function Button({ text, type = "button", onClick }) {
	return (
		<button className={styles["btn"]} type={type} onClick={onClick}>
			{text}
		</button>
	);
}
