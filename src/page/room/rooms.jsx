import styles from "./rooms.module.css";
import accommodationImg from "../../assets/rooms/accommodation.jpg";
import dinningImg from "../../assets/rooms/dinning.jpg";
import gymImg from "../../assets/rooms/gym.jpg";
import meetingsImg from "../../assets/rooms/meetings.jpg";
import swimmingImg from "../../assets/rooms/swimming.jpg";
import weddingImg from "../../assets/rooms/wedding.jpg";
import Button from "../../components/button/button";
import Input from "../../components/input/input";

export default function Rooms() {
	return (
		<section id="rooms" className={styles["rooms"]}>
			<div className={styles["container"]}>
				<div className={styles["book-a-room"]}>
					<div className={styles["room-heading"]}>
						<h2>Book a Room</h2>
						<p>Fill out the form below to reserve your stay with us.</p>
					</div>
					<form className={styles["booking-form"]}>
						<Input id="check-in" type="date" label="Check-in Date" />
						<Input id="check-out" type="date" label="Check-out Date" />
						<Input id="guests" type="number" min="1" label="Number of Guests" />
						<Button type="submit" text="Book Now" />
					</form>
				</div>

				<div className={styles["room-grid"]}>
					<div className={`${styles["accommodation"]} ${styles["room"]}`}>
						<img src={accommodationImg} alt="Accommodation" />
						<h3>Accommodation</h3>
					</div>
					<div className={`${styles["dinning"]} ${styles["room"]}`}>
						<img src={dinningImg} alt="Dinning" />
						<h3>Dinning</h3>
					</div>
					<div className={`${styles["meetings"]} ${styles["room"]}`}>
						<img src={meetingsImg} alt="Conferences & meetings" />
						<h3>Conferences & meetings</h3>
					</div>
					<div className={`${styles["facilities"]} ${styles["room"]}`}>
						<img src={gymImg} alt="Service & Facilities" />
						<h3>Service & Facilities</h3>
					</div>
					<div className={`${styles["wedding"]} ${styles["room"]}`}>
						<img src={weddingImg} alt="Wedding" />
						<h3>Wedding</h3>
					</div>
					<div className={`${styles["swimming"]} ${styles["room"]}`}>
						<img src={swimmingImg} alt="Swimming" />
						<h3>Swimming</h3>
					</div>
				</div>
			</div>
		</section>
	);
}
