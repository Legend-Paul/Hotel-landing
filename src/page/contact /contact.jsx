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

function HotelInfo() {
	return (
		<ul className={styles["details"]}>
			<li>
				<strong>Adress</strong>
				<a href={mapsLink} target="_blank" rel="noopener noreferrer">
					123 Hotel Road, Nyeri
				</a>
			</li>
			<li>
				<strong>Phone</strong>
				<a href="tel+254708521286">+254708521286</a>
			</li>
			<li>
				<strong>Phone</strong>
				<a href="mailto:kamunyap950@gmail.com">Email</a>
			</li>
			<li>
				<strong>Reception</strong>
				<a href="http://wa.me/+254708521286">Open 24 hours</a>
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
