"use client";

import React from "react";

import { ChevronDown } from "lucide-react";
import { BellIcon, SettingsIcon, SidebarChevronDown } from "../shared/svg";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const Header = () => {
  return (
    <div className="font-archivo flex justify-center bg-none p-4 xl:justify-end">
      <div className="bg-neutral-1100/3 flex max-w-full flex-wrap items-center gap-3 rounded-full border border-white/20 px-4 py-3 shadow-sm backdrop-blur-3xl md:max-w-fit md:flex-nowrap md:px-6">
        <Button className="group hover:bg-neutral-1100/6 flex items-center justify-center rounded-full p-2 text-gray-800 transition duration-500">
          <SettingsIcon
            size={24}
            className="text-neutral-1100 duration-500 group-hover:text-purple-700"
            strokeWidth={1.5}
          />
        </Button>

        <Button className="group hover:bg-neutral-1100/6 flex items-center justify-center rounded-full p-2 text-gray-800 transition">
          <BellIcon
            size={24}
            className="text-neutral-1100 duration-500 group-hover:text-purple-700"
            strokeWidth={1.5}
          />
        </Button>

        <div className="bg-neutral-1100/14 mx-1 hidden h-6 w-px md:block"></div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="hover:bg-neutral-1100/6 group hidden cursor-pointer items-center gap-2 rounded-full px-3 py-1 transition duration-500 md:flex">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-100">
                <span className="text-base font-semibold text-teal-600">A</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-neutral-1100 max-w-[120px] truncate text-xs font-semibold duration-500 group-hover:text-purple-700">
                  AB Manufacture M...
                </span>
                <SidebarChevronDown
                  size={14}
                  className="text-neutral-1100 duration-500 group-hover:text-purple-700"
                  strokeWidth={2}
                />
              </div>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="border-neutral-1100/3 pop-shadow-sm text-neutral-1100 w-56 border-4 bg-white font-medium">
            <DropdownMenuItem className="cursor-pointer hover:bg-purple-100">
              Account
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer hover:bg-purple-100">
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer hover:bg-purple-100">
              Settings
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer hover:bg-purple-100">
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="bg-neutral-1100/14 mx-1 hidden h-6 w-px md:block"></div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="group relative cursor-pointer">
              <Avatar className="h-10 w-10 overflow-hidden border-2 border-gray-200 transition-all duration-300">
                <AvatarImage src="/user/user.svg" alt="Profile" />
                <AvatarFallback>A</AvatarFallback>
              </Avatar>

              <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center rounded-full bg-purple-900/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <ChevronDown
                  size={20}
                  className="-translate-y-2 transform text-white opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100"
                  strokeWidth={2.5}
                />
              </div>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="mt-2 w-56 border-none bg-white">
            <DropdownMenuLabel>Account</DropdownMenuLabel>
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};

export default Header;
