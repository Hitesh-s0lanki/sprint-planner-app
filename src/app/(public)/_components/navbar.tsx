"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import {
  Menu,
  LayoutDashboard,
  LogOut,
  ChevronDown,
  ArrowRight,
  Home,
  Briefcase,
  Info,
  Phone,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useNavigationSheet } from "@/hooks/use-navigation-sheet";
import NavigationSheet from "@/components/sheets/navigation-sheet";
import { useUser, useClerk } from "@clerk/nextjs";
import { motion, AnimatePresence } from "motion/react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { GenerateAvatar } from "@/components/ui/generate-avatar";

const navItems = [
  { name: "Home", path: "/", icon: Home },
  { name: "Investors", path: "/investors", icon: Briefcase },
  { name: "About", path: "/about", icon: Info },
  { name: "Contact", path: "/contact", icon: Phone },
];

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { onOpen } = useNavigationSheet();
  const { isSignedIn, isLoaded, user } = useUser();
  const { signOut } = useClerk();

  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = async () => {
    await signOut();
    router.push("/");
  };

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          scrolled ? "backdrop-blur-md border-border" : "bg-transparent",
        )}
      >
        <div className="flex py-4 items-center justify-between px-4 md:px-6 lg:px-12 max-w-7xl mx-auto">
          {/* Logo Section */}
          <Link
            href="/"
            className="flex items-center gap-2 group transition-opacity hover:opacity-90"
          >
            <div className="relative size-10 overflow-hidden rounded-xl flex items-center justify-center">
              <Image
                src="/logo.svg"
                alt="SprintPlanner logo"
                width={42}
                height={42}
                className="object-contain transition-transform duration-300 group-hover:scale-110 h-7 w-7 md:h-8 md:w-8"
              />
            </div>
            <h1 className="font-bold tracking-tight text-lg md:text-xl text-foreground">
              SprintPlanner
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center justify-center gap-2 rounded-full transition-all duration-300">
            <AnimatePresence>
              {navItems.map((item) => {
                const isActive = pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    onMouseEnter={() => setHoveredPath(item.path)}
                    onMouseLeave={() => setHoveredPath(null)}
                    onClick={() => setHoveredPath(null)}
                    className={cn(
                      "relative px-4 py-1.5 rounded-full text-sm font-medium transition-colors z-10 flex items-center gap-1.5",
                      isActive
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {item.name}
                    {isActive && (
                      <motion.div
                        layoutId="navbar-active"
                        className="absolute inset-x-3 -bottom-[4px] h-[3px] bg-primary rounded-t-full z-0"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                    {hoveredPath === item.path && (
                      <motion.div
                        layoutId="navbar-hover"
                        className="absolute inset-0 bg-background rounded-full -z-10 shadow-sm border border-border/50"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                  </Link>
                );
              })}
            </AnimatePresence>
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-4">
            {isLoaded ? (
              isSignedIn ? (
                <div className="flex items-center gap-3">
                  <Button
                    variant="default"
                    size="sm"
                    className="hidden lg:flex rounded-full shadow-sm hover:shadow"
                    asChild
                  >
                    <Link href="/app">
                      Dashboard <ArrowRight className="ml-1 h-3.5 w-3.5" />
                    </Link>
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        className="flex items-center gap-2 h-auto p-1 rounded-full hover:bg-secondary/80 outline-none ring-0 focus-visible:ring-0"
                      >
                        <GenerateAvatar
                          seed={user?.fullName || "User"}
                          variant="initials"
                          className="size-9 border"
                        />
                        <ChevronDown className="h-4 w-4 text-muted-foreground" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="end"
                      className="w-56 mt-2 rounded-xl p-2 shadow-lg border-border/40"
                    >
                      <div className="flex flex-col space-y-1 p-2 mb-2 border-b">
                        <p className="text-sm font-medium leading-none">
                          {user?.fullName}
                        </p>
                        <p className="text-xs leading-none text-muted-foreground mt-1">
                          {user?.primaryEmailAddress?.emailAddress}
                        </p>
                      </div>
                      <DropdownMenuItem
                        onClick={() => router.push("/app")}
                        className="cursor-pointer rounded-lg py-2"
                      >
                        <LayoutDashboard className="h-4 w-4 mr-2 text-primary" />
                        Dashboard
                      </DropdownMenuItem>
                      <DropdownMenuSeparator className="my-1" />
                      <DropdownMenuItem
                        onClick={handleLogout}
                        className="cursor-pointer text-destructive focus:text-destructive focus:bg-destructive/10 rounded-lg py-2"
                      >
                        <LogOut className="h-4 w-4 mr-2" />
                        Log out
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="font-medium hover:bg-secondary/80 rounded-full px-4"
                    asChild
                  >
                    <Link href="/sign-in">Log in</Link>
                  </Button>
                  <Button
                    size="sm"
                    className="font-medium rounded-full px-5 shadow-sm hover:shadow"
                    asChild
                  >
                    <Link href="/sign-up">Get Started</Link>
                  </Button>
                </div>
              )
            ) : (
              <div className="flex items-center gap-3">
                <div className="w-16 h-8 bg-muted animate-pulse rounded-full"></div>
                <div className="w-24 h-8 bg-muted animate-pulse rounded-full"></div>
              </div>
            )}
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 md:hidden">
            {isLoaded ? (
              isSignedIn ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="flex items-center gap-1.5 h-auto p-1 rounded-full hover:bg-secondary/80 focus-visible:ring-0"
                    >
                      <GenerateAvatar
                        seed={user?.fullName || "User"}
                        variant="initials"
                        className="size-8 border"
                      />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    className="w-56 mt-2 rounded-xl p-2 shadow-lg border-border/40"
                  >
                    <div className="flex flex-col space-y-1 p-2 mb-2 border-b">
                      <p className="text-sm font-medium leading-none">
                        {user?.fullName}
                      </p>
                      <p className="text-xs leading-none text-muted-foreground mt-1">
                        {user?.primaryEmailAddress?.emailAddress}
                      </p>
                    </div>
                    <DropdownMenuItem
                      onClick={() => router.push("/app")}
                      className="cursor-pointer rounded-lg py-2"
                    >
                      <LayoutDashboard className="h-4 w-4 mr-2 text-primary" />
                      Dashboard
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="my-1" />
                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="cursor-pointer text-destructive focus:text-destructive focus:bg-destructive/10 rounded-lg py-2"
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Log out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button
                  size="sm"
                  className="font-medium rounded-full px-4 text-xs h-8 shadow-sm"
                  asChild
                >
                  <Link href="/sign-up">Get Started</Link>
                </Button>
              )
            ) : (
              <div className="w-8 h-8 bg-muted animate-pulse rounded-full"></div>
            )}

            <Button
              onClick={onOpen}
              variant="ghost"
              size="icon"
              className="rounded-full hover:bg-secondary/80 focus-visible:ring-0 ml-1 h-9 w-9"
              aria-label="Menu"
            >
              <Menu className="h-5 w-5 text-foreground" />
            </Button>
          </div>
        </div>
      </header>
      <NavigationSheet />
    </>
  );
};

export default Navbar;
