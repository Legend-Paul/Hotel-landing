import Button from "../../components/button/button";
import Input from "../../components/input/input";
import TextArea from "../../components/textarea/textarea";
import styles from "./contact.module.css";

export default function Contact() {
	return (
		<section className={styles["contact"]}>
			<div className="container">
				<div className="heading">
					<h2>Contact Page</h2>
					<p>
						Have a question or ready to book? We would love to here from you.
					</p>
				</div>
				<div className="contact-image">
					<h3>Get In Touch</h3>
				</div>
			</div>
			<div className="content">
				<div className="contact-info"></div>
				<article className="f-a-q"></article>
				<form method="post">
					<ContactForm />
				</form>
			</div>
		</section>
	);
}

function HotelInfo() {
	return (
		<ul className="details">
			<li>
				<strong>Adress</strong>
				<span>123 Hotel Road, Nyeri</span>
			</li>
			<li>
				<strong>Phone</strong>
				<a href="tel+254708521286">+254708521286</a>
			</li>
			<li>
				<strong>Phone</strong>
				<a href="mailto:qamunyamaina950@gmail.com">Email</a>
			</li>
			<li>
				<strong>Reception</strong>
				<span>Open 24 hours</span>
			</li>
		</ul>
	);
}

function ContactForm() {
	return (
		<form className="contact-form">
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
