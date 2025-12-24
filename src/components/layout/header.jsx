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
      <div className="bg-neutral-1100/3 flex max-w-full flex-wrap items-center gap-3 rounded-full border border-white/20 px-4 py-3 backdrop-blur-3xl md:max-w-fit md:flex-nowrap md:px-3">
        <div className="flex items-center">
          <Button className="group hover:bg-neutral-1100/6 text-purple-1000 flex h-12 w-12 items-center justify-center rounded-full transition duration-500 hover:text-purple-700">
            <SettingsIcon size={24} strokeWidth={1.5} />
          </Button>

          <Button className="group hover:bg-neutral-1100/6 text-purple-1000 flex h-12 w-12 items-center justify-center rounded-full transition hover:text-purple-700">
            <BellIcon size={24} strokeWidth={1.5} />
          </Button>
        </div>
        <div className="bg-neutral-1100/14 mx-1 hidden h-6 w-px md:block"></div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="hover:bg-neutral-1100/6 group hidden h-12 cursor-pointer items-center gap-2 rounded-full px-3 transition duration-500 md:flex">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-100">
                <span className="text-base font-semibold text-teal-600">A</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-neutral-1100 max-w-[18ch] truncate text-xs font-semibold duration-500 group-hover:text-purple-700">
                  AB Manufacture M...
                </span>
                <SidebarChevronDown
                  size={14}
                  className="text-neutral-1100 duration-500 group-hover:text-purple-700"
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
              <Avatar className="h-11 w-11 overflow-hidden border border-transparent duration-300 hover:border-2 hover:border-neutral-200">
                <AvatarImage src="/user/user.svg" alt="Profile" />
                <AvatarFallback>A</AvatarFallback>
              </Avatar>

              <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center rounded-full bg-purple-900/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <ChevronDown
                  size={14}
                  className="-translate-y-2 transform text-white opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100"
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
      </div>
    </div>
  );
};

export default Header;
