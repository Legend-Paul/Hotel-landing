import homepageImg from "../../assets/home1.jpg";
import Button from "../../components/button/button";
import styles from "./home.module.css";

const scrollTorooms = () => {
	document.getElementById("rooms")?.scrollIntoView({ behavior: "smooth" });
};

export default function Home() {
	return (
		<section id="home" className={styles["home"]}>
			<div className={styles["container"]}>
				<div className={styles["content"]}>
					<h1>Welcome to Star Bytes</h1>
					<p>
						Experience the ultimate in comfort and luxury at Star Bytes. Our
						beautifully designed rooms and suites offer the perfect blend of
						style and functionality, ensuring a memorable stay for every guest.
					</p>
					<p>
						We are dedicated to providing exceptional service and creating an
						environment where guests can relax and unwind.
					</p>
				</div>
				<div className={styles["button-container"]}>
					<Button text="View Rooms" href="#rooms" onClick={scrollTorooms} />
				</div>
			</div>
		</section>
	);
}
