import { useEffect, useState } from "react";

export default function UseScrollSpy(ids) {
	const [active, setActive] = useState(ids[0]);

	useEffect(() => {
		const sections = ids
			.map((id) => document.getElementById(id))
			.filter(Boolean);

		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (!entry.isIntersecting) return;
					const id = entry.target.id;
					setActive(id);

					if (window.location.hash !== `#${id}`) {
						window.history.replaceState(null, "", `#${id}`);
					}
				});
			},
			{ rootMargin: "-45% 0px -50% 0px" },
		);

		sections.forEach((section) => observer.observe(section));

		return () => observer.disconnect();
	}, [ids]);
	return active;
}
