import Breadcrumbs from "@/components/Breadcrumbs/Breadcrumbs";
import PageWrapper from "@/components/PageWrapper/PageWrapper";
import { getTelegramBotUrl } from "@/lib/mixaro-api";

export const metadata = {
	title: "Mixaro Shop - Telegram Access",
};

const AuthPage = () => {
	return (
		<PageWrapper>
			<Breadcrumbs title="authentication" />
			<section style={{ padding: "2rem 0", textAlign: "center" }}>
				<h2>Use Telegram to continue</h2>
				<p>
					Mixaro Shop uses Telegram as the main identity, wallet and order
					channel. Open the bot to start shopping, pay, and track updates.
				</p>
				<a href={getTelegramBotUrl()}>Open Mixaro bot</a>
			</section>
		</PageWrapper>
	);
};
export default AuthPage;
