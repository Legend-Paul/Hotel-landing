import { useEffect, useState } from "react";
import Button from "../button/button";
import styles from "./header.module.css";
import UseScrollSpy from "../../utils/useScrollSpy";

const links = [
	{ label: "Home", id: "home" },
	{ label: "About", id: "about" },
	{ label: "Rooms", id: "rooms" },
	{ label: "Contact", id: "contact" },
];

const sectionIds = links.map((link) => link.id);

const scrollToRooms = () => {
	document.getElementById("rooms")?.scrollIntoView({ behavior: "smooth" });
};

export default function Header() {
	const [open, setOpen] = useState(false);
	const active = UseScrollSpy(sectionIds);

	useEffect(() => {
		if (!open) return;

		const onkeyDownn = (e) => {
			if (e.key === "Escape") setOpen(false);
		};
		return () => {
			document.addEventListener("keydown", onkeyDownn);
			document.body.style.overflow = "hidden";
		};
	}, [open]);

	return (
		<header className={styles["header"]}>
			<div className={styles["container"]}>
				<a href="/" className={styles["logo"]}>
					Star Bytes
				</a>
				<DesktopNav active={active} />
				<div className={styles["actions"]}>
					<div className={styles["cta"]}>
						<Button text="Book Now" onClick={scrollToRooms} />
					</div>
				</div>
				<button
					type="button"
					className={styles["menu-btn"]}
					aria-label={open ? "Close menu" : "Open menu"}
					aria-controls="sidebar"
					aria-expanded={open}
					onClick={() => setOpen((open) => !open)}
				>
					<span></span>
					<span></span>
					<span></span>
				</button>
			</div>
			<SideBar open={open} setOpen={setOpen} onclose={() => setOpen(false)} />
		</header>
	);
}

function DesktopNav({ active }) {
	return (
		<nav className={styles["nav"]}>
			{links.map((link) => (
				<a
					key={link.id}
					href={`#${link.id}`}
					className={link.id === active ? `${styles["active"]}` : ""}
				>
					{link.label}
				</a>
			))}
		</nav>
	);
}

function SideBar({ open, setOpen, onClose }) {
	return (
		<div
			className={`${styles["backdrop"]} ${open ? styles["show"] : ""}`}
			onClick={onclose}
		>
			<aside
				id="sidebar"
				className={`${styles["sidebar"]} ${open ? styles["open"] : ""}`}
			>
				<button
					type="button"
					className={styles["close-btn"]}
					aria-label={"Close menu"}
					aria-controls="sidebar"
					aria-expanded={!open}
					onClick={() => setOpen((open) => !open)}
				>
					<span></span>
					<span></span>
				</button>

				<nav aria-label="mobile">
					{links.map((link) => (
						<a
							key={link.id}
							href={`#${link.id}`}
							onClick={onClose}
							tabIndex={open ? 0 : -1}
							className={`${styles["active"]}`}
						>
							{link.label}
						</a>
					))}
				</nav>
				<Button
					text="Book now"
					onClick={() => {
						onclose();
					}}
				/>
			</aside>
		</div>
	);
}
