"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "@/context/I18nContext";
import { useCartContext } from "@/context/CartContext";
import { 
    HiOutlineHome, HiHome,
    HiOutlineShoppingBag, HiShoppingBag,
    HiOutlineShoppingCart, HiShoppingCart,
    HiOutlineUser, HiUser 
} from "react-icons/hi";
import styles from "./BottomNav.module.scss";

const BottomNav = () => {
    const path = usePathname();
    const { t } = useI18n();
    const { totalItems } = useCartContext();

    const navItems = [
        { id: 'home', url: '/', label: t('nav.home'), icon: HiOutlineHome, activeIcon: HiHome },
        { id: 'products', url: '/products', label: t('nav.products'), icon: HiOutlineShoppingBag, activeIcon: HiShoppingBag },
        { id: 'cart', url: '/cart', label: 'Cart', icon: HiOutlineShoppingCart, activeIcon: HiShoppingCart, badge: totalItems },
        { id: 'profile', url: '/about', label: t('auth.profile'), icon: HiOutlineUser, activeIcon: HiUser },
    ];

    return (
        <nav className={styles.bottomNav}>
            {navItems.map((item) => {
                const isActive = path === item.url;
                const Icon = isActive ? item.activeIcon : item.icon;

                return (
                    <Link key={item.id} href={item.url} className={`${styles.navItem} ${isActive ? styles.active : ''}`}>
                        <div className={styles.iconWrapper}>
                            <Icon className={styles.icon} />
                            {item.badge > 0 && <span className={styles.badge}>{item.badge}</span>}
                        </div>
                        <span className={styles.label}>{item.label}</span>
                    </Link>
                );
            })}
        </nav>
    );
};

export default BottomNav;
