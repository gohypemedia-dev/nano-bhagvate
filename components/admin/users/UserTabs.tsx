"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export interface UserTabItem {
  value: string;
  label: string;
}

export default function UserTabs({
  userId,
  activeTab,
  tabs,
  children,
}: {
  userId: string;
  activeTab: string;
  tabs: UserTabItem[];
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [optimisticTab, setOptimisticTab] = useState<string | null>(null);

  const currentTab = isPending && optimisticTab ? optimisticTab : activeTab;

  const handleSelect = (value: string) => {
    if (value === activeTab) return;
    setOptimisticTab(value);
    startTransition(() => {
      router.push(`/admin/users/${userId}?tab=${value}`);
    });
  };

  return (
    <>
      <nav aria-label="User history sections" className="flex gap-2 overflow-x-auto pb-1">
        {tabs.map((item) => {
          const active = currentTab === item.value;
          return (
            <button
              key={item.value}
              type="button"
              onClick={() => handleSelect(item.value)}
              aria-current={active ? "page" : undefined}
              className={`shrink-0 rounded-lg px-3 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                active
                  ? "bg-[#2B201A] text-white"
                  : "border border-[#E7D8C8] bg-white hover:bg-[#FBF2E7]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {isPending ? (
        <div className="rounded-xl border border-[#E7D8C8] bg-white p-10 flex flex-col items-center justify-center gap-2 text-[#2B201A]/70">
          <Loader2 className="w-6 h-6 animate-spin text-[#E86F1D]" />
          <p className="text-sm font-medium">Loading section...</p>
        </div>
      ) : (
        children
      )}
    </>
  );
}
