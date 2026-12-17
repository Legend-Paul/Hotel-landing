import Button from "../button/button";
import styles from "./header.module.css";

const links = [
	{ label: "Home", id: "home" },
	{ label: "About", id: "about" },
	{ label: "Rooms", id: "rooms" },
	{ label: "Contact", id: "contact" },
];

export default function Header() {
	return (
		<header className={styles["header"]}>
			<div className={styles["container"]}>
				<a href="/" className={styles["logo"]}>
					Star Bytes
				</a>
				<nav className={styles["nav"]}>
					{links.map((link) => (
						<a key={link.id} href={`#${link.id}`}>
							{link.label}
						</a>
					))}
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

function SideBar() {
	return (
		<nav>
			{links.map((link) => (
				<a key={link.id} href={`#${link.id}`}>
					{link.label}
				</a>
			))}
		</nav>
	);
}
