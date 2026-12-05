import Header from "./components/header/header.jsx";
import Home from "./page/home/home";
import About from "./page/about/about.jsx";

function App() {
	return (
		<>
			<Header />
			<main>
				<Home />
				<About />
			</main>
		</>
	);
}

export default App;
