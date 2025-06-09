import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@radix-ui/react-dropdown-menu';
import { Moon, Sun, Settings, LogOut, User, Wallet, FileText, HelpCircle, Users, Bell, BookOpen, LucideSparkle, Contrast } from 'lucide-react';
import { useTheme } from 'next-themes';
import Link from 'next/link';
interface SideNavigationProps {
    isActive: boolean,
}
function SideNavigation(props: SideNavigationProps) {
    const { theme } = useTheme()
    return (
        <Card className={cn("absolute top-15 right-4 w-64 bg-background p-3 flex-col text-sm gap-y-0 font-normal", props.isActive ? "flex" : "hidden")}>
            <div className="mb-0">
                <div className="flex items-center gap-x-2">
                    <Avatar className='size-10 rounded-lg'>
                        <AvatarImage
                            src="https://media.daily.dev/image/upload/s--6Q2lnUNa--/f_auto/v1715581987/avatars/avatar_gKJMx9kKXdRpYViAnTF4H"
                            alt="Profile"
                        />
                    </Avatar>
                    <div>
                        <p className="text-sm font-medium">ThuanNguyen</p>
                        <p className="text-xs text-gray-400">@katz_thuan</p>
                    </div>
                </div>
                <Button className="w-full mt-2 bg-green-500 text-sm text-black py-0 rounded-lg font-bold hover:bg-green-600 transition">
                    <LucideSparkle strokeWidth={1.5} className="size-6" />Level Up
                </Button>
            </div>

            <nav className="flex-1 mt-3 text-[14px] ">
                <ul className="space-y-0">
                    <div className='border-t py-2'>
                        <li className="">
                            <Link href="/profile" className="flex items-center p-2 hover:bg-foreground/5 rounded">
                                <User className="!size-4 mr-3" /> Your profile
                            </Link>
                        </li>
                        <li>
                            <Link href="/wallet" className="flex items-center p-2 hover:bg-foreground/5 rounded">
                                <Wallet className="!size-4 mr-3" /> Core wallet
                            </Link>
                        </li>
                        <li>
                            <Link href="/devcard" className="flex items-center p-2 hover:bg-foreground/5 rounded">
                                <FileText className="!size-4 mr-3" /> DevCard
                            </Link>
                        </li>
                    </div>
                    <li className="flex flex-row border-t py-2 hover:bg-foreground/5 rounded">
                        <div className="w-full flex items-center p-2  ">
                            Theme
                        </div>
                        <Card className="rounded-lg shadow-lg flex flex-row gap-x-1 p-1">
                            <Button size="icon" variant={theme == "dark" ? "outline" : "ghost"} className={cn("flex items-center hover:bg-foreground/5 rounded-md size-7", theme == "dark" ? "!bg-foreground/10" : "")}>
                                <Moon />
                            </Button>
                            <Button size="icon" variant={theme == "light" ? "outline" : "ghost"} className={cn("flex items-center hover:bg-foreground/5 rounded-md size-7", theme == "light" ? "!bg-foreground/10" : "")}>
                                <Sun />
                            </Button>
                            <Button size="icon" variant={theme == "optional" ? "outline" : "ghost"} className={cn("flex items-center hover:bg-foreground/5 rounded-md size-7", theme == "optional" ? "!bg-foreground/10" : "")}>
                                <Contrast />
                            </Button>
                        </Card>
                    </li>
                    <div className='border-t py-2'>
                        <li>
                            <Link href="/settings" className="flex items-center p-2 hover:bg-foreground/5 rounded">
                                <Settings className="!size-4 mr-3" /> Settings
                            </Link>
                        </li>
                        <li>
                            <Link href="/subscriptions" className="flex items-center p-2 hover:bg-foreground/5 rounded">
                                <Bell className="!size-4 mr-3" /> Subscriptions
                            </Link>
                        </li>
                        <li>
                            <Link href="/organizations" className="flex items-center p-2 hover:bg-foreground/5 rounded">
                                <Users className="!size-4 mr-3" /> Organizations
                            </Link>
                        </li>
                        <li>
                            <Link href="/invite" className="flex items-center p-2 hover:bg-foreground/5 rounded">
                                <Users className="!size-4 mr-3" /> Invite friends
                            </Link>
                        </li>
                    </div>
                    <div className='border-t py-2'>
                        <li>
                            <Link href="/changelog" className="flex items-center p-2 hover:bg-foreground/5 rounded">
                                <BookOpen className="!size-4 mr-3" /> Changelog
                            </Link>
                        </li>
                        <li>
                            <Link href="/advertise" className="flex items-center p-2 hover:bg-foreground/5 rounded">
                                <Bell className="!size-4 mr-3" /> Advertise
                            </Link>
                        </li>
                        <li>
                            <Link href="/docs" className="flex items-center p-2 hover:bg-foreground/5 rounded">
                                <FileText className="!size-4 mr-3" /> Docs
                            </Link>
                        </li>
                        <li>
                            <Link href="/support" className="flex items-center p-2 hover:bg-foreground/5 rounded">
                                <HelpCircle className="!size-4 mr-3" /> Support
                            </Link>
                        </li>
                    </div>
                    <li>
                        <Link href="/logout" className="flex items-center p-2 hover:bg-foreground/5 rounded">
                            <LogOut className="!size-4 mr-3" /> Log out
                        </Link>
                    </li>
                </ul>
            </nav>

            <div className="mt-auto text-xs text-gray-500 flex gap-x-1">
                <p>Terms</p>
                <p>Privacy</p>
                <p>Guidelines</p>
            </div>
        </Card>
    );
};

export default SideNavigation;