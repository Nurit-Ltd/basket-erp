"use client";

import {
  CurvyTriangleIcon,
  DefineConditionPlusIcon,
  SideBarLockIcon,
  SidebarChevronDown,
  SidebarSearch,
} from "@/components/shared/svg";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  getMenuHref,
  moduleDescriptions,
  moduleMenus,
  moduleTitles,
  modules,
} from "@/data/nav-item-data";

const Sidebar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const getActiveModuleFromPath = (p) => {
    if (p?.startsWith("/sales")) return "Sales";
    if (p?.startsWith("/inventory")) return "Inventory";
    if (p?.startsWith("/purchase")) return "Purchase";
    if (p?.startsWith("/finance")) return "Finance";
    if (p?.startsWith("/user-management")) return "User Management";
    if (p?.startsWith("/crm")) return "CRM";
    if (p?.startsWith("/reports")) return "Reports";
    return "Home";
  };
  const activeModule = getActiveModuleFromPath(pathname);
  const [activeMenu, setActiveMenu] = useState(null);
  const [expandedMenus, setExpandedMenus] = useState({});

  const toggleExpanded = (id) => {
    setExpandedMenus((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const defaultExpanded = activeModule === "Finance" ? { Sales: true } : {};

  return (
    <div className="font-archivo hidden h-screen w-73 flex-col pt-2 text-white xl:flex">
      <div className="flex flex-1">
        <div className="relative px-2">
          <Link href="#" className="flex h-9 w-9 items-center justify-center">
            <Image
              src="/logo.svg"
              width={36}
              height={36}
              alt="Basket Logo"
              className="h-auto w-full"
            />
          </Link>

          {/* Left Sidebar Icons */}

          <div className="bg-neutral-1100/6 absolute top-48 left-2 flex h-fit w-11 flex-col items-center rounded-l-2xl">
            {modules.map((mod, index) => {
              const Icon = mod.icon;
              const active = activeModule === mod.id;
              return (
                <div key={`module-${mod.id}`} className="group relative w-full">
                  <Button
                    onClick={() => {
                      const list = moduleMenus[mod.id] || [];
                      const first = list.find(
                        (it) => it.type === "menu" && !it.locked,
                      );
                      const href = first ? getMenuHref(mod.id, first.id) : "/";
                      router.push(href);
                    }}
                    className={`relative flex h-11 w-full cursor-pointer justify-center p-3 transition-all duration-300 ${
                      active
                        ? "relative z-10 rounded-l-2xl rounded-tr-none rounded-br-none bg-purple-900 text-white"
                        : "hover:bg-neutral-1100/6 text-neutral-1100 rounded-lg bg-transparent hover:text-purple-700"
                    }`}
                  >
                    <Icon size={20} />

                    {(active || index === 0) && (
                      <CurvyTriangleIcon
                        className={`absolute top-0 right-0 -translate-y-full transition-all duration-300 select-none ${
                          active ? "text-purple-900" : "text-neutral-1100/6"
                        }`}
                      />
                    )}
                    {(active || index === modules.length - 1) && (
                      <CurvyTriangleIcon
                        className={`absolute right-0 bottom-0 translate-y-full -scale-y-[1] transition-all duration-300 select-none ${
                          active ? "text-purple-900" : "text-neutral-1100/6"
                        }`}
                      />
                    )}
                    {!active && (
                      <div className="pointer-events-none absolute left-1/2 z-10 opacity-0 transition-all duration-200 ease-out group-hover:left-full group-hover:opacity-100">
                        <div className="bg-purple-1000 relative rounded-sm px-3 py-2 text-base leading-tight text-white">
                          <div className="bg-purple-1000 absolute top-1/2 right-full h-2.5 w-2.5 translate-x-[60%] -translate-y-1/2 rotate-45 rounded-xs" />
                          {mod.id}
                        </div>
                      </div>
                    )}
                  </Button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Menu Section */}
        <div className="flex h-[1064px] w-60 flex-col gap-16 rounded-2xl bg-purple-900">
          {activeModule && (
            <div className="flex flex-col gap-3 p-2 px-3 py-3">
              <div>
                <h1 className="text-xl font-bold text-white">
                  {moduleTitles[activeModule]}
                </h1>
                <p className="text-xs leading-[1.5em] tracking-[0.02em] text-purple-300">
                  {moduleDescriptions[activeModule]}
                </p>
              </div>

              {/* Search */}
              <div className="border-neutral-1100/8 flex h-8 items-center gap-2 rounded-sm border px-2">
                <SidebarSearch size={16} className="text-white" />
                <Input
                  type="text"
                  placeholder="Search in sales"
                  className="flex-1 border-none bg-transparent text-sm text-white shadow-none placeholder:text-neutral-300/16 focus:border-none focus-visible:ring-0"
                />
              </div>
            </div>
          )}

          {/* Menus */}
          <div>
            <div className="mx-auto mb-5 w-full px-2">
              <Button className="flex w-full items-center justify-center gap-2 rounded-md bg-purple-800 px-4 py-2.5 text-sm leading-[1.3em] font-semibold text-white transition-all duration-300 hover:bg-transparent hover:ring-1 hover:ring-purple-800 focus-visible:ring-2 focus-visible:ring-purple-700">
                <span className="relative">
                  Create New Sale
                  <span className="absolute bottom-0.5 left-0 h-px w-3 bg-white"></span>
                </span>

                <DefineConditionPlusIcon className="h-4 w-4 transition-transform" />
              </Button>
            </div>

            {activeModule && (
              <div
                className="font-archivo scrollbar-hide flex flex-col gap-2 overflow-y-auto pl-2 font-medium"
                style={{ height: "calc(1064px - 200px)" }}
              >
                {moduleMenus[activeModule]?.map((item, index) => {
                  if (item.type === "divider")
                    return (
                      <div key={`divider-${index}`} className="my-2 h-px px-4">
                        <div className="h-px bg-neutral-100/4" />
                      </div>
                    );

                  if (item.type === "parent") {
                    const isExpanded =
                      expandedMenus[item.id] ??
                      defaultExpanded[item.id] ??
                      false;
                    return (
                      <div
                        key={`parent-${item.id}-${index}`}
                        className={
                          isExpanded ? "w-58 rounded-lg bg-white/4" : ""
                        }
                      >
                        <Button
                          onClick={() => toggleExpanded(item.id)}
                          className="flex h-8 cursor-pointer items-center gap-2 rounded-lg pl-2"
                        >
                          <span className="flex-1 text-left text-sm">
                            {item.name}
                          </span>
                          <SidebarChevronDown
                            size={12}
                            className={`transition-transform ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </Button>

                        {isExpanded && item.children?.length > 0 && (
                          <div className="pl-2">
                            {item.children.map((sub, subIndex) => {
                              const href = getMenuHref(activeModule, sub.id);
                              const isActive = pathname === href;

                              return (
                                <Link
                                  key={`sub-${sub.id}-${subIndex}`}
                                  href={href}
                                >
                                  <Button
                                    disabled={sub.locked}
                                    className={`relative flex h-8 w-full items-center gap-2 rounded-lg pl-4 pr-0${
                                      sub.locked
                                        ? "cursor-not-allowed opacity-60"
                                        : ""
                                    } ${
                                      isActive
                                        ? "bg-transparent"
                                        : "transition-all duration-300 hover:bg-white/5 hover:pl-6"
                                    } `}
                                  >
                                    <span
                                      className={`flex-1 text-left text-sm ${
                                        sub.locked
                                          ? "text-purple-300"
                                          : "text-white"
                                      }`}
                                    >
                                      {sub.name}
                                    </span>

                                    {/* Active line after text */}
                                    {isActive && !sub.locked && (
                                      <span className="h-px w-full rounded-full bg-purple-300"></span>
                                    )}

                                    {/* Lock icon */}
                                    {sub.locked && (
                                      <SideBarLockIcon size={12} />
                                    )}
                                  </Button>
                                </Link>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  }

                  if (item.type === "menu") {
                    const href = getMenuHref(activeModule, item.id);
                    const isActive = pathname === href;

                    return (
                      <Link key={`menu-${item.id}-${index}`} href={href}>
                        <Button
                          disabled={item.locked}
                          className={`flex h-8 w-full items-center gap-2 rounded-lg pr-0 pl-2 ${item.locked ? "cursor-not-allowed" : ""} ${
                            isActive
                              ? "bg-transparent"
                              : "transition-all duration-300 hover:bg-neutral-100/4 hover:pl-4"
                          } `}
                        >
                          <span
                            className={`flex-1 cursor-pointer text-left text-sm font-medium ${
                              item.locked ? "text-purple-300" : "text-white"
                            }`}
                          >
                            {item.name}
                          </span>

                          {/* Right after text: active line */}
                          {isActive && !item.locked && (
                            <span className="h-px w-full rounded-full bg-purple-300"></span>
                          )}

                          {item.locked && <SideBarLockIcon size={12} />}
                        </Button>
                      </Link>
                    );
                  }

                  return null;
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
