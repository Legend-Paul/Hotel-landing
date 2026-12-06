import styles from "./rooms.module.css";
import accommodationImg from "../../assets/rooms/accommodation.jpg";
import dinningImg from "../../assets/rooms/dinning.jpg";
import gymImg from "../../assets/rooms/gym.jpg";
import meetingsImg from "../../assets/rooms/meetings.jpg";
import swimmingImg from "../../assets/rooms/swimming.jpg";
import weddingImg from "../../assets/rooms/wedding.jpg";
import Button from "../../components/button/button";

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
						<div className={styles["form-group"]}>
							<label htmlFor="check-in">Check-in Date</label>
							<input type="date" id="check-in" />
						</div>
						<div className={styles["form-group"]}>
							<label htmlFor="check-out">Check-out Date</label>
							<input type="date" id="check-out" />
						</div>
						<div className={styles["form-group"]}>
							<label htmlFor="guests">Number of Guests</label>
							<input type="number" id="guests" min="1" />
						</div>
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
