import Header from "./components/header/header.jsx";
import Home from "./page/home/home";
import About from "./page/about/about.jsx";
import Rooms from "./page/room/rooms.jsx";
import Contact from "./page/contact /contact.jsx";
import Footer from "./components/footer/footer.jsx";

function App() {
	return (
		<>
			<Header />
			<main>
				<Home />
				<About />
				<Rooms />
				<Contact />
			</main>
			<Footer />
		</>
	);
}

export default App;
