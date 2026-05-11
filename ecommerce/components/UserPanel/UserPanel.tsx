import { getTelegramBotUrl } from "@/lib/mixaro-api";
import styles from "./UserPanel.module.scss";

const UserPanel = () => {
	return (
		<div className={styles.user}>
			<a href={getTelegramBotUrl()} className={styles.user__login}>
				Open Bot
			</a>
		</div>
	);
};
export default UserPanel;
