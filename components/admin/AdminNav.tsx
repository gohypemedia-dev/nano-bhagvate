"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  HeartHandshake,
  Images,
  Calendar,
  Package,
  Users,
  UserRound,
  Loader2,
} from "lucide-react";
import { useAdminNavigation } from "./AdminNavigationContext";

export default function AdminNav() {
  const router = useRouter();
  const pathname = usePathname();
  const { pendingPath, navigate } = useAdminNavigation();
  const [counts, setCounts] = useState({ donations: 0, users: 0, members: 0, orders: 0 });

  useEffect(() => {
    let active = true;
    if (pathname.startsWith("/admin/users")) {
      const nowIso = new Date().toISOString();
      localStorage.setItem("nbv_admin_users_seen_at", nowIso);
      setCounts((prev) => ({ ...prev, users: 0 }));
    }
    const usersSince = localStorage.getItem("nbv_admin_users_seen_at");
    const qs = usersSince ? `?usersSince=${encodeURIComponent(usersSince)}` : "";
    fetch(`/api/admin/notifications${qs}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        setCounts({
          donations: Number(data.donations) || 0,
          users: pathname.startsWith("/admin/users") ? 0 : Number(data.users) || 0,
          members: Number(data.members) || 0,
          orders: Number(data.orders) || 0,
        });
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [pathname]);

  // Active state tracks optimistic pending path immediately on click (0ms switch)
  const effectivePath = pendingPath ? pendingPath.split("?")[0] : pathname;

  const isDonations =
    effectivePath === "/admin" || effectivePath.startsWith("/admin/donations");
  const isMembers = effectivePath.startsWith("/admin/members");
  const isOrders = effectivePath.startsWith("/admin/orders");
  const isEvents = effectivePath.startsWith("/admin/events");
  const isGallery = effectivePath.startsWith("/admin/gallery");

  const links = [
    {
      href: "/admin",
      label: "Donations",
      active: isDonations,
      icon: HeartHandshake,
      badge: counts.donations,
    },
    {
      href: "/admin/users",
      label: "Users",
      active: effectivePath.startsWith("/admin/users"),
      icon: UserRound,
      badge: counts.users,
    },
    {
      href: "/admin/members",
      label: "Members",
      active: isMembers,
      icon: Users,
      badge: counts.members,
    },
    {
      href: "/admin/orders",
      label: "Book Orders",
      active: isOrders,
      icon: Package,
      badge: counts.orders,
    },
    {
      href: "/admin/events",
      label: "Events",
      active: isEvents,
      icon: Calendar,
    },
    {
      href: "/admin/gallery",
      label: "Gallery",
      active: isGallery,
      icon: Images,
    },
  ];

  return (
    <nav className="flex items-center gap-1 sm:gap-2">
      {links.map((link) => {
        const isThisPending = Boolean(
          pendingPath &&
            (pendingPath.split("?")[0] === link.href ||
              (link.href !== "/admin" && pendingPath.startsWith(link.href)))
        );

        const Icon = link.icon;

        return (
          <Link
            key={link.href}
            href={link.href}
            prefetch={true}
            onMouseEnter={() => {
              router.prefetch(link.href);
            }}
            onTouchStart={() => {
              router.prefetch(link.href);
            }}
            onClick={(e) => {
              // Trigger instant optimistic section transition and preloader
              e.preventDefault();
              navigate(link.href);
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
              link.active
                ? "bg-[#2B201A] text-white shadow-xs"
                : "text-[#2B201A]/70 hover:text-[#2B201A] hover:bg-[#FBF2E7]"
            }`}
          >
            {isThisPending ? (
              <Loader2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin text-[#E86F1D]" />
            ) : (
              <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            )}
            <span>{link.label}</span>
            {"badge" in link && typeof link.badge === "number" && link.badge > 0 && (
              <span className="ml-0.5 px-1.5 py-0.5 text-[10px] font-extrabold leading-none rounded-full bg-[#E86F1D] text-white">
                {link.badge}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
