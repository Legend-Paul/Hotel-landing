import styles from "./about.module.css";
import about1 from "../../assets/about1.jpg";
import about2 from "../../assets/about2.jpg";
import about3 from "../../assets/about3.jpg";

export default function About() {
	return (
		<section id="about" className={styles["about"]}>
			<div className={styles["container"]}>
				<h2>About Star Bytes</h2>
				<div className={styles["content"]}>
					<div
						className={`${styles["our-mission"]} ${styles["about-section"]}`}
					>
						<div className={styles["image-container"]}>
							<img src={about1} alt="Our Mission" />
						</div>
						<div className={styles["our-mission-content"]}>
							<h3>Our Mission</h3>
							<p>
								At Star Bytes, our mission is to provide exceptional service,
								comfort, and style in every aspect of your stay. We strive to
								create an environment where guests can relax and unwind, while
								enjoying the luxurious amenities and beautifully designed rooms
								and suites.
							</p>
						</div>
					</div>
					<div className={`${styles["our-vision"]} ${styles["about-section"]}`}>
						<div className={styles["our-vision-content"]}>
							<h3>Our Vision</h3>
							<p>
								Our vision is to be recognized as a premier hotel that offers a
								luxurious and unforgettable experience for our guests. We aim to
								set the standard for excellence in hospitality, and to create a
								welcoming and memorable environment for every guest who walks
								through our doors.
							</p>
						</div>
						<div className={styles["image-container"]}>
							<img src={about2} alt="Our Vision" />
						</div>
					</div>
					<div className={styles["our-values"]}>
						<h3>Our Values</h3>
						<ul className={styles["values-list"]}>
							<li>Exceptional Service</li>
							<li>Attention to Detail</li>
							<li>Comfort and Style</li>
						</ul>
					</div>
					{/* <p>
						Star Bytes is a premier hotel that offers a luxurious and
						unforgettable experience for our guests. Our mission is to provide
						exceptional service, comfort, and style in every aspect of your
						stay.
					</p>
					<p>
						We pride ourselves on our attention to detail, from our beautifully
						designed rooms and suites to our world-class amenities. Our team is
						dedicated to ensuring that every guest feels welcome and valued, and
						we strive to create an environment where you can relax and unwind.
					</p> */}
				</div>
			</div>
		</section>
	);
}
