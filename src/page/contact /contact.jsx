import Button from "../../components/button/button";
import Input from "../../components/input/input";
import TextArea from "../../components/textarea/textarea";
import styles from "./contact.module.css";

const ADDRESS = "Star Bytes Hotel, 123 Hotel Room";
const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;
const faqs = [
	{
		id: 1,
		question: `Which are the check-in and check-out times?`,
		answer: `Check-in is from 2:00 PM and check-out is from 11:00 AM. Early check-in 
			and late check-out are available on request.`,
	},
	{
		id: 2,
		question: `Is breakfast included in the room price?`,
		answer: `Breakfast is included in the selected offers. Otherwise it can be added 
			to any booking at the front desk or when you reverse.`,
	},
	{
		id: 3,
		question: `Do you offer transport transfers?`,
		answer: `Yes. Contact us with your arrival details and we arrange a pickup from you.`,
	},
	{
		id: 4,
		question: `What is your cancellation policy?`,
		answer: `You can cancell free of charge up to 48 hours before check-in. Later 
			cancellation maybe charged for the first night.`,
	},
	{
		id: 5,
		question: `Can i host a wedding or a conference at the hotel?`,
		answer: `Yes we have spaces for weddings, meetings and events. Send your 
			date and number of guests and we will prepare a quote`,
	},
	{
		id: 6,
		question: `Is parking available?`,
		answer: `Free secure parking is available for all guest.`,
	},
];

const icons = {
	address: (
		<>
			<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
			<circle cx="12" cy="10" r="3" />
		</>
	),
	phone: (
		<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
	),
	email: (
		<>
			<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
			<polyline points="22 6 12 13 2 6" />
		</>
	),
	reception: (
		<>
			<circle cx="12" cy="12" r="10" />
			<polyline points="12 6 12 12 16 14" />
		</>
	),
};

export default function Contact() {
	return (
		<section id="contact" className={styles["contact"]}>
			<div className={styles["container"]}>
				<div className={styles["heading"]}>
					<h2>Contact Page</h2>
					<p>
						Have a question or ready to book? We would love to here from you.
					</p>
				</div>
				<div className={styles["content"]}>
					<div className={styles["contact-info"]}>
						<HotelInfo />
						<ContactForm />
					</div>
					<Faq />
				</div>
			</div>
		</section>
	);
}

function Icon({ children }) {
	return (
		<svg
			className={styles["icon"]}
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
		>
			{children}
		</svg>
	);
}

function HotelInfo() {
	return (
		<ul className={styles["details"]}>
			<li>
				<Icon>{icons.address}</Icon>
				<a
					href={mapsLink}
					target="_blank"
					rel="noopener noreferrer"
					aria-label="Address: 123 Hotel Road, Nyeri"
				>
					123 Hotel Road, Nyeri
				</a>
			</li>
			<li>
				<Icon>{icons.phone}</Icon>
				<a href="tel:+254708521286" aria-label="Phone: +254 708 521 286">
					+254 708 521 286
				</a>
			</li>
			<li>
				<Icon>{icons.email}</Icon>
				<a
					href="mailto:kamunyap950@gmail.com"
					aria-label="Email: kamunyap950@gmail.com"
				>
					kamunyap950@gmail.com
				</a>
			</li>
			<li>
				<Icon>{icons.reception}</Icon>
				<a
					href="https://wa.me/254708521286"
					target="_blank"
					rel="noopener noreferrer"
					aria-label="Reception on WhatsApp, open 24 hours"
				>
					Open 24 hours
				</a>
			</li>
		</ul>
	);
}

function ContactForm() {
	return (
		<form
			action="https://formsubmit.co/kamunyap950@gmail.com"
			className={styles["contact-form"]}
		>
			<Input
				id="name"
				type="text"
				label={"Your Name"}
				placeholder={"Legend Paul"}
				required
			/>
			<Input
				id="email"
				type="text"
				label={"Email Adress"}
				placeholder={"example@gmail.com"}
				required
			/>
			<TextArea
				id={"message"}
				label={"Enter your message"}
				placeholder={"Message"}
				rows={"6"}
				required
			/>
			<Button text="Submit Message" type="submit" />
		</form>
	);
}

function Faq() {
	return (
		<div className={styles["faq"]}>
			<h3>Frequently Asked Questions</h3>
			<div className={styles["faq-list"]}>
				{faqs.map((faq) => (
					<details key={faq.id} className={styles["faq-item"]}>
						<summary className={styles["faq-question"]}>{faq.question}</summary>
						<p className={styles["faq-answer"]}>{faq.answer}</p>
					</details>
				))}
			</div>
		</div>
	);
}
