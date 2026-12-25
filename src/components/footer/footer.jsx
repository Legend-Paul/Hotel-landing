import styles from "./footer.module.css";

const quickLinks = [
	{ label: "Home", id: "home" },
	{ label: "About", id: "about" },
	{ label: "Rooms", id: "rooms" },
	{ label: "Contact", id: "contact" },
];

const services = [
	"Accommodation",
	"Dining",
	"Conferences & Meetings",
	"Weddings",
	"Swimming",
];

const socials = [
	{
		name: "Facebook",
		href: "https://www.facebook.com/profile.php?id=61559198734658",
		path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
	},
	{
		name: "Instagram",
		href: "https://www.instagram.com/legend_paul254/",
		path: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z",
	},
	{
		name: "X",
		href: "https://x.com/Legend_Paul254?t=9t6Zx5pgxjX7lpMdu6Bz8A&s=08",
		path: "M4 4l16 16M20 4L4 20",
	},
];

export default function () {
	const year = new Date().getFullYear();
	return (
		<footer className={styles["footer"]}>
			<div className={styles["container"]}>
				<div className={styles["footer-grid"]}>
					<Socials />
					<QuickLinks />
					<Services />
					<Contact />
					<Bottom />
				</div>
			</div>
		</footer>
	);
}

function Socials() {
	return (
		<div className={styles["brand"]}>
			<a href="#home" className={styles["logo"]}>
				Star Bytes
			</a>
			<p>Exceptional service, comfort and style in every partof your stay</p>
			<ul className={styles["socials"]}>
				{socials.map((social) => (
					<li key={social.name}>
						<a
							href={social.href}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={social.name}
						>
							<svg
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
								aria-hidden="true"
							>
								<path d={social.path} />
							</svg>
						</a>
					</li>
				))}
			</ul>
		</div>
	);
}

function QuickLinks() {
	return (
		<nav aria-label="Footer">
			<h4>Quick Links</h4>
			<ul>
				{quickLinks.map((link) => (
					<li key={link.id}>
						<a href={`#${link.id}`}>{link.label}</a>
					</li>
				))}
			</ul>
		</nav>
	);
}

function Services() {
	return (
		<div>
			<h4>Our Services</h4>
			<ul>
				{services.map((service) => (
					<li key={service}>
						<a href="#rooms">{service}</a>
					</li>
				))}
			</ul>
		</div>
	);
}

function Contact() {
	return (
		<div>
			<h4>Contact</h4>
			<ul>
				<li>123 Hotel Road, Nyeri</li>
				<li>
					<a href="tel+254708521286">+254708521286</a>
				</li>
				<li>
					<a href="mailto:kamunyap@gmail.com">kamunyap@gmail.com</a>
				</li>
			</ul>
		</div>
	);
}

function Bottom({ year }) {
	return (
		<div className={styles["bottom"]}>
			<p>&copy; {year} Star Bytes. All right reseved.</p>
			<a href="#home">Back to top &uarr;</a>
		</div>
	);
}
