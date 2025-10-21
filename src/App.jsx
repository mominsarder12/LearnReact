import { useState } from "react";
import Card from "./assets/components/card/card.jsx";
import "./App.css";

function App() {
	const users = [
		{
			user: "Momin Sarder",
			designation: "Developer",
			image:
				"https://images.unsplash.com/photo‑RL3VmazW1Vg?w=415&auto=format&fit=crop&q=80",
		},
		{
			user: "Ayesha Khan",
			designation: "Designer",
			image:
				"https://images.unsplash.com/photo‑WcFw7p_Jh0w?w=415&auto=format&fit=crop&q=80",
		},
		{
			user: "Rahul Dev",
			designation: "Frontend Developer",
			image:
				"https://images.unsplash.com/photo‑WSrA9nDHBDo?w=415&auto=format&fit=crop&q=80",
		},
		{
			user: "Fatima Noor",
			designation: "Backend Developer",
			image:
				"https://images.unsplash.com/photo‑_eOqGteoPZA?w=415&auto=format&fit=crop&q=80",
		},
		{
			user: "Ali Raza",
			designation: "Full Stack Developer",
			image:
				"https://images.unsplash.com/photo‑fxCwQUJzqI4?w=415&auto=format&fit=crop&q=80",
		},
		{
			user: "Sana Malik",
			designation: "UI/UX Designer",
			image:
				"https://images.unsplash.com/photo‑RL3VmazW1Vg?w=415&auto=format&fit=crop&q=80", // reused image for example
		},
		{
			user: "Zain Siddiqui",
			designation: "Software Engineer",
			image:
				"https://images.unsplash.com/photo‑WcFw7p_Jh0w?w=415&auto=format&fit=crop&q=80", // reused image for example
		},
		{
			user: "Noor Jahan",
			designation: "QA Engineer",
			image:
				"https://images.unsplash.com/photo‑WSrA9nDHBDo?w=415&auto=format&fit=crop&q=80", // reused image for example
		},
	];

	return users.map(function (user, index) {
		return (
			<Card
				key={index}
				user={user.user}
				designation={user.designation}
				image="https://plus.unsplash.com/premium_photo-1760386367223-f418541fbc2c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=415"
			/>
		);
	});
}

export default App;
