import Header from "./components/header/header.jsx";
import Home from "./page/home/home";
import About from "./page/about/about.jsx";
import Rooms from "./page/room/rooms.jsx";

function App() {
	return (
		<>
			<Header />
			<main>
				<Home />
				<About />
				<Rooms />
			</main>
		</>
	);
}

export default App;
