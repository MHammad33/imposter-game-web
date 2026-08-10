"use client";

import { useEffect } from "react";
import { socket } from "@/lib/socket";

export default function Home() {
	useEffect(() => {
		// Log when browser successfully connects to the socket server
		socket.on("connect", () => {
			console.log("Connected to socket server", socket.id);
		});

		// Clean up the socket connection when the component unmounts
		return () => {
			socket.off("connect");
		};
	}, []);

	return <></>;
}
