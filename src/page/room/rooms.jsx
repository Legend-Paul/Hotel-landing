import styles from "./rooms.module.css";
import accommodationImg from "../../assets/rooms/accommodation.jpg";
import diningImg from "../../assets/rooms/dining.jpg";
import facilitiesImg from "../../assets/rooms/facilities.jpg";
import meetingsImg from "../../assets/rooms/meetings.jpg";
import swimmingImg from "../../assets/rooms/swimming.jpg";
import weddingImg from "../../assets/rooms/wedding.jpg";

import suiteImg from "../../assets/rooms/suite.jpg";
import familyImg from "../../assets/rooms/family.jpg";
import weekendImg from "../../assets/rooms/weekend.jpg";

import Button from "../../components/button/button";
import Input from "../../components/input/input";
import { useState } from "react";

const offers = [
	{
		id: 1,
		name: "Romantic Gateway",
		image: suiteImg,
		description:
			"A night in our deluxe suite with dinner for two and late checkout.",
		people: 2,
		nights: 1,
		oldPrice: 18000,
		price: 14500,
		badge: "20% off",
	},
	{
		id: 2,
		name: "Family Escape",
		image: familyImg,
		description:
			"Two connecting rooms, breakefast includedand a free pool access for kids",
		people: 4,
		nights: 2,
		oldPrice: 42000,
		price: 35000,
		badge: "Best value",
	},
	{
		id: 3,
		name: "Weekend Retreat",
		image: weekendImg,
		description: "Friday to sunday stay with spa credit and a welcome drink",
		people: 4,
		nights: 2,
		oldPrice: 42000,
		price: 35000,
		badge: "Limited",
	},
];

const toDateString = (date) => {
	const year = date.getFullYear();
	const month = String(date.getMonth() + 1).padStart(2, "0");
	const day = String(date.getDate()).padStart(2, "0");
	return `${year}-${month}-${day}`;
};

const addDays = (dateString, days) => {
	const date = new Date(`${dateString}T00:00:00`);
	date.setDate(date.getDate() + days);
	return toDateString(date);
};

export default function Rooms() {
	const today = toDateString(new Date());
	const [checkIn, setCheckIn] = useState("");
	const [checkOut, setCheckOut] = useState("");
	const [guests, setGuests] = useState(1);
	const [error, setError] = useState("");

	const handleCheckIn = (e) => {
		const value = e.target.value;
		setCheckIn(value);
	};

	const handleCheckOut = (e) => {
		const value = e.target.value;
		setCheckOut(value);
	};

	const handleGuests = (e) => {
		const value = e.target.value;
		setGuests(value);
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		if (!checkIn || !checkOut || !guests)
			return setError("Please fill out all fields");
		if (checkIn < today)
			return setError("Check in date must be today or later");
		if (checkIn >= checkOut)
			return setError("Check out date must be after check in date");
		if (guests < 1) return setError("Number of guests must be greater than 0");

		setError("");
	};

	return (
		<section id="rooms" className={styles["rooms"]}>
			<div className={styles["container"]}>
				<BookingForm
					checkIn={checkIn}
					today={today}
					handleCheckIn={handleCheckIn}
					handleCheckOut={handleCheckOut}
					handleGuests={handleGuests}
					handleSubmit={handleSubmit}
					error={error}
				/>
				<RoomGrid />
				<Offer />
			</div>
		</section>
	);
}

function BookingForm({
	checkIn,
	today,
	handleCheckIn,
	handleCheckOut,
	handleGuests,
	handleSubmit,
	error,
}) {
	return (
		<div className={styles["book-a-room"]}>
			<div className={styles["room-heading"]}>
				<h2>Book a Room</h2>
				<p>Fill out the form below to reserve your stay with us.</p>
			</div>
			<form
				className={styles["booking-form"]}
				method="POST"
				onSubmit={handleSubmit}
			>
				<p className={styles["error"]}>{error}</p>
				<Input
					id="check-in"
					type="date"
					label="Check-in Date"
					onChange={handleCheckIn}
					min={today}
					required
					placeholder={"mm/dd/yyyy"}
				/>
				<Input
					id="check-out"
					type="date"
					label="Check-out Date"
					onChange={handleCheckOut}
					min={checkIn ? addDays(checkIn, 1) : today}
					required
				/>
				<Input
					id="guests"
					type="number"
					min="1"
					max="10"
					label="Number of Guests"
					onChange={handleGuests}
					required
					placeholder={"e.g 1"}
				/>
				<Button type="submit" text="Book Now" />
			</form>
		</div>
	);
}

function RoomGrid() {
	return (
		<div className={styles["room-grid"]}>
			<div className={`${styles["accommodation"]} ${styles["room"]}`}>
				<img src={accommodationImg} alt="Accommodation" />
				<h3>Accommodation</h3>
			</div>
			<div className={`${styles["dining"]} ${styles["room"]}`}>
				<img src={diningImg} alt="Dining" />
				<h3>Dining</h3>
			</div>
			<div className={`${styles["meetings"]} ${styles["room"]}`}>
				<img src={meetingsImg} alt="Conferences & meetings" />
				<h3>Conferences & meetings</h3>
			</div>
			<div className={`${styles["facilities"]} ${styles["room"]}`}>
				<img src={facilitiesImg} alt="Service & Facilities" />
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
	);
}

function Offer() {
	return (
		<div className={styles["special-offers"]}>
			<h3>Special offers</h3>
			<h4>Best offer of the month</h4>
			<p>
				Experience fantastic benefit and obtain better rates when you make a
				direct booking on our official website
			</p>
			<div className={styles["offers"]}>
				{offers.map((offer) => (
					<OfferCard key={offer.id} offer={offer} />
				))}
			</div>
		</div>
	);
}

function OfferCard({ offer }) {
	const { name, image, description, people, nights, oldPrice, price, badge } =
		offer;

	const formatPrice = (amount) =>
		new Intl.NumberFormat("en-KE", {
			style: "currency",
			currency: "KES",
			maximumFractionDigits: 0,
		}).format(amount);

	return (
		<article className={styles["offer-card"]}>
			<div className={styles["offer-image"]}>
				<img src={image} alt={name} />
				{badge && <span className={styles["offer-badge"]}></span>}
			</div>
			<div className={styles["offer-body"]}>
				<div className={styles["offer-body"]}>
					<h4>{name}</h4>
					<p>{description}</p>
				</div>
				<ul className={styles["offer-meta"]}>
					<li>
						{people} {people === 1 ? "person" : "people"}
					</li>
					<li>
						{nights} {nights === 1 ? "night" : "nights"}
					</li>
				</ul>
				<div className={styles["offer-footer"]}>
					<div className={styles["offer-price"]}>
						{oldPrice && <s>{formatPrice(oldPrice)}</s>}
						<strong>{formatPrice(price)}</strong>
					</div>
					<Button text="Book offer" />
				</div>
			</div>
		</article>
	);
}
