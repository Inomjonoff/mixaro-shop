import Link from "next/link";
import { usePathname } from "next/navigation";
import { getTelegramBotUrl } from "@/lib/mixaro-api";
import { navLinks } from "@/utils/constants";
import { FaTimes } from "react-icons/fa";
import styles from "./MobileNav.module.scss";

type MobileNavProps = {
	isNavOpen: boolean;
	onClose: () => void;
};

const MobileNav = ({ isNavOpen, onClose }: MobileNavProps) => {
	const path = usePathname();
	const botUrl = getTelegramBotUrl();

	return (
		<>
			<div
				className={`${styles.backdrop} ${isNavOpen && styles.visible}`}
				onClick={onClose}
			></div>
			<aside className={`${styles.sidebar} ${isNavOpen && styles.visible}`}>
				<button className={styles.sidebar__button} onClick={onClose}>
					<FaTimes />
				</button>
				<nav className={styles.sidebar__nav}>
					{navLinks.map((link) => (
						<Link
							href={link.url}
							key={link.id}
							onClick={onClose}
							className={`${link.url === path && styles.active}`}
						>
							{link.text}
						</Link>
					))}
					<a href={botUrl} onClick={onClose}>
						Open Telegram Bot
					</a>
				</nav>
			</aside>
		</>
	);
};
export default MobileNav;
