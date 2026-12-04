import Button from "../button/button";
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
					<Button
						text="Book Now"
						onClick={() => alert("Booking functionality coming soon!")}
					/>
				</div>
			</div>
		</header>
	);
}
