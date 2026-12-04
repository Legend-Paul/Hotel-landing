import styles from "./header.module.css";

export default function Header() {
	return (
		<header className={styles["header"]}>
			<div className={styles["container"]}>
				<a href="/" className={styles["logo"]}>
					Star Bytes
				</a>
				<nav className={styles["nav"]}>
					<a href="/">Home</a>
					<a href="/rooms">Rooms</a>
					<a href="/about">About</a>
					<a href="/contact">Contact</a>
				</nav>
				<div className={styles["cta"]}>
					<a href="/book" className={styles["btn"]}>
						Book Now
					</a>
				</div>
			</div>
		</header>
	);
}
