"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Separator } from "@/components/ui/separator";
import { menuOptions } from "@/lib/constants";
import { Database, GitBranch, LucideMousePointerClick } from "lucide-react";
import { ModeToggle } from "../global/mode-toggle";

type Props = {};

const MenuOptions = (props: Props) => {
  const pathname = usePathname();

  return (
    <nav
      className="dark-bg-black h-screen overflow-scroll justify-between flex items-center
     flex-col gap-10 py-6 px-2"
    >
      <div className="flex flex-col items-center justify-center gap-8">
        <Link className="flex font-bold flex-row w-20" href="/">
          <Image
            src="/autowala-light.png"
            alt="logo"
            width={40}
            height={40}
            className="m-auto"
          />
        </Link>
        <TooltipProvider>
          {menuOptions.map((menuItem) => (
            <ul key={menuItem.name}>
              <Tooltip delayDuration={0}>
                <TooltipTrigger>
                  <li>
                    <Link
                      href={menuItem.href}
                      className={clsx(
                        `group h-8 w-8 flex items-center justify-center
                            scale-[1.5] rounded-lg p-0.75 cursor-pointer`,
                        {
                          "dark:bg-[#2f006b] bg-[#eee0ff]":
                            pathname === menuItem.href,
                        }
                      )}
                    >
                      <menuItem.Component
                        selected={pathname === menuItem.href}
                      />
                    </Link>
                  </li>
                </TooltipTrigger>
                <TooltipContent
                  side="right"
                  className="bg-black/10 backdrop-blur-xl"
                >
                  <p>{menuItem.name}</p>
                </TooltipContent>
              </Tooltip>
            </ul>
          ))}
        </TooltipProvider>
        <Separator />
        <div
          className="flex items-center flex-col gap-9 dark:bg-[#353346]/30 
             py-4 px-2 rounded-full h-56 overflow-scroll border"
        >
          <div
            className="relative dark:bg-[#353346]/70 p-2 rounded-full 
            dark:border-t-2 dark:border-t-[#353346]"
          >
            <LucideMousePointerClick className="dark:text-white" size={18} />
            <div
              className="border-l-2 border-muted-foreground/50 h-6 
          absolute left-1/2 transform -translate-x-1/2 -bottom-7.5"
            ></div>
          </div>
          <div
            className="relative dark:bg-[#353346]/70 p-2 rounded-full 
            dark:border-t-2 dark:border-t-[#353346]"
          >
            <GitBranch className="dark:text-white" size={18} />
            <div
              className="border-l-2 border-muted-foreground/50 h-6 
          absolute left-1/2 transform -translate-x-1/2 -bottom-7.5"
            ></div>
          </div>
          <div
            className="relative dark:bg-[#353346]/70 p-2 rounded-full 
            dark:border-t-2 dark:border-t-[#353346]"
          >
            <Database className="dark:text-white" size={18} />
            <div
              className="border-l-2 border-muted-foreground/50 h-6 
          absolute left-1/2 transform -translate-x-1/2 -bottom-7.5"
            />
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-center items-center gap-8">
        <ModeToggle />
      </div>
    </nav>
  );
};

export default MenuOptions;
