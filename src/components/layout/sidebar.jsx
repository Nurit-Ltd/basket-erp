"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CurvyTriangleIcon,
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
  const [activeModule, setActiveModule] = useState("Home");
  const [activeMenu, setActiveMenu] = useState(null);
  const [expandedMenus, setExpandedMenus] = useState({});

  const toggleExpanded = (id) => {
    setExpandedMenus((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Set active module based on current pathname
  useEffect(() => {
    if (pathname?.startsWith("/sales")) {
      setActiveModule("Sales");
    } else if (pathname?.startsWith("/inventory")) {
      setActiveModule("Inventory");
    } else if (pathname?.startsWith("/purchase")) {
      setActiveModule("Purchase");
    } else if (pathname?.startsWith("/finance")) {
      setActiveModule("Finance");
    } else if (pathname?.startsWith("/user-management")) {
      setActiveModule("User Management");
    } else if (pathname?.startsWith("/crm")) {
      setActiveModule("CRM");
    } else if (pathname?.startsWith("/reports")) {
      setActiveModule("Reports");
    } else {
      setActiveModule("Home");
    }
  }, [pathname]);

  useEffect(() => {
    if (activeModule === "Finance") {
      setExpandedMenus((prev) => ({ ...prev, Sales: true }));
    }
  }, [activeModule]);

  return (
    <div className="fixed top-6 left-0 max-h-screen  w-73 hidden xl:flex flex-col text-white font-archivo">
      <div className="w-9 h-9 relative -top-2 left-0 ml-2 flex items-center justify-center">
        <Image src="/logo.svg" width={36} height={36} alt="Basket Logo" />
      </div>

      <div className="flex flex-1 -mt-11.5 relative">
        {/* Left Sidebar Icons */}
        <div className="w-11 bg-neutral-200/6 rounded-l-2xl flex flex-col items-center h-fit mt-47 ml-2 relative">
          {modules.map((mod, index) => {
            const Icon = mod.icon;
            const active = activeModule === mod.id;
            return (
              <div key={`module-${mod.id}`} className="relative w-full">
                <Button
                  onClick={() => {
                    const list = moduleMenus[mod.id] || [];
                    const first = list.find(
                      (it) => it.type === "menu" && !it.locked
                    );
                    const href = first ? getMenuHref(mod.id, first.id) : "/";
                    router.push(href);
                  }}
                  className={`w-full p-3 cursor-pointer flex justify-center transition-all duration-300 h-11 ${
                    active
                      ? "bg-purple-900  text-white relative z-10 rounded-l-2xl rounded-tr-none rounded-br-none"
                      : "bg-transparent hover:bg-neutral-250 rounded-lg"
                  }`}
                >
                  <Icon
                    className={active ? "text-white" : "text-neutral-1100"}
                    size={20}
                  />

                  {(active || index === 0) && (
                    <CurvyTriangleIcon
                      className={`absolute top-0 right-0 -translate-y-full duration-300 transition-all select-none ${
                        active ? "text-purple-900" : "text-neutral-200/6"
                      }`}
                    />
                  )}
                  {(active || index === modules.length - 1) && (
                    <CurvyTriangleIcon
                      className={`absolute bottom-0 right-0 -scale-y-[1] translate-y-full duration-300 transition-all select-none ${
                        active ? "text-purple-900" : "text-neutral-200/6"
                      }`}
                    />
                  )}
                </Button>
              </div>
            );
          })}
        </div>

        {/* Right Menu Section */}
        <div className="flex flex-col w-60 rounded-2xl bg-purple-900 gap-16 h-[1064px]">
          {activeModule && (
            <div className="flex flex-col gap-3 px-3 py-3 p-2">
              <div>
                <h1 className="text-white text-xl font-bold">
                  {moduleTitles[activeModule]}
                </h1>
                <p className="text-xs text-purple-300 leading-[1.5em] tracking-[0.02em]">
                  {moduleDescriptions[activeModule]}
                </p>
              </div>

              {/* Search */}
              <div className="flex items-center gap-2 px-2 h-8 border border-white/10 rounded">
                <SidebarSearch size={16} className="text-white" />
                <Input
                  type="text"
                  placeholder="Search"
                  className="flex-1 bg-transparent shadow-none focus:border-none focus-visible:ring-0 border-none text-sm text-white placeholder:text-white/16"
                />
              </div>
            </div>
          )}

          {/* Menus */}
          {activeModule && (
            <div
              className="flex flex-col pl-2 font-archivo font-medium gap-2 overflow-y-auto scrollbar-hide"
              style={{ height: "calc(1064px - 200px)" }}
            >
              {moduleMenus[activeModule]?.map((item, index) => {
                if (item.type === "divider")
                  return (
                    <div key={`divider-${index}`} className="px-4 h-px my-2">
                      <div className="h-px bg-neutral-100/4" />
                    </div>
                  );

                if (item.type === "parent") {
                  const isExpanded =
                    expandedMenus[item.id] ?? defaultExpanded[item.id] ?? false;
                  return (
                    <div
                      key={`parent-${item.id}-${index}`}
                      className={isExpanded ? "bg-white/4 rounded-lg w-58" : ""}
                    >
                      <Button
                        onClick={() => toggleExpanded(item.id)}
                        className="flex items-center cursor-pointer h-8 pl-2 gap-2  rounded-lg"
                      >
                        <span className="flex-1 text-sm text-left">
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
                                  className={`
                                   relative flex  items-center h-8 pl-4 gap-2 rounded-lg w-full
                                   ${
                                     sub.locked
                                       ? "opacity-60 cursor-not-allowed"
                                       : ""
                                   }
                                   ${
                                     isActive
                                       ? "bg-transparent"
                                       : "hover:pl-6 hover:bg-white/5 transition-all duration-300"
                                   }
                                    `}
                                >
                                  <span
                                    className={`flex-1  text-sm text-left ${
                                      sub.locked
                                        ? "text-purple-300"
                                        : "text-white"
                                    }`}
                                  >
                                    {sub.name}
                                  </span>

                                  {/* Active line after text */}
                                  {isActive && !sub.locked && (
                                    <span className=" w-[80%] h-px bg-purple-300 rounded-full -ml-2 translate-x-4"></span>
                                  )}

                                  {/* Lock icon */}
                                  {sub.locked && <SideBarLockIcon size={12} />}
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
                        className={`
                        flex items-center  h-8 pl-2 gap-2 rounded-lg w-full
                         ${item.locked ? "cursor-not-allowed" : ""}
                          ${
                            isActive
                              ? "bg-transparent"
                              : "hover:pl-4 hover:bg-neutral-100/4 transition-all duration-300"
                          }
                          `}
                      >
                        <span
                          className={`flex-1 text-sm font-medium cursor-pointer text-left ${
                            item.locked ? "text-purple-300" : "text-white"
                          }`}
                        >
                          {item.name}
                        </span>

                        {/* Right after text: active line */}
                        {isActive && !item.locked && (
                          <span className="-ml-2 translate-x-4 bg-purple-300 rounded-full w-full h-px"></span>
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
  );
};

export default Sidebar;
