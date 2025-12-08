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
    <div className="p-4 flex  bg-none justify-center xl:justify-end font-archivo">
      <div className="flex flex-wrap md:flex-nowrap items-center gap-3 px-4 md:px-6 py-3 bg-neutral-150 backdrop-blur-3xl border border-white/20 shadow-sm rounded-full max-w-full md:max-w-fit">
        <Button className="flex items-center justify-center p-2 text-gray-800 hover:bg-white/60 rounded-lg transition">
          <SettingsIcon
            size={24}
            className="text-neutral-1100"
            strokeWidth={1.5}
          />
        </Button>

        <Button className="flex items-center justify-center p-2 text-gray-800 hover:bg-white/60 rounded-lg transition">
          <BellIcon size={24} className="text-neutral-1100" strokeWidth={1.5} />
        </Button>

        <div className="hidden md:block w-px h-6 bg-neutral-300/14 mx-2"></div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="hidden md:flex items-center gap-2 px-3 py-1 cursor-pointer hover:bg-white/60 rounded-lg transition">
              <div className="flex items-center justify-center w-8 h-8 bg-teal-100 rounded-full">
                <span className="text-base font-semibold text-teal-600">A</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-xs font-semibold text-neutral-1100 truncate max-w-[120px]">
                  AB Manufacture M...
                </span>
                <SidebarChevronDown
                  size={14}
                  className="text-neutral-1100"
                  strokeWidth={2}
                />
              </div>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56 bg-white border-none">
            <DropdownMenuLabel>Account</DropdownMenuLabel>
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="hidden md:block w-px h-6 bg-neutral-300/14 mx-2"></div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="relative group cursor-pointer">
              <Avatar className="w-10 h-10 border-2 border-gray-200 transition-all duration-300 overflow-hidden">
                <AvatarImage src="/user/user.svg" alt="Profile" />
                <AvatarFallback>A</AvatarFallback>
              </Avatar>

              <div className="absolute inset-0 bg-purple-900/60 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none z-10">
                <ChevronDown
                  size={20}
                  className="text-white transform transition-all duration-300 ease-out group-hover:translate-y-0 -translate-y-2 group-hover:opacity-100 opacity-0"
                  strokeWidth={2.5}
                />
              </div>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56 bg-white border-none mt-2">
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
