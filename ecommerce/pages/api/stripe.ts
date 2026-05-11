import type { NextApiRequest, NextApiResponse } from "next";

export default async function handler(
	req: NextApiRequest,
	res: NextApiResponse
) {
	res.setHeader("Allow", "GET");
	res.status(410).json({
		error: "Stripe checkout was removed. Use the Telegram bot for wallet and checkout.",
	});
}
