import { ChartColumn, Link, QrCode } from "lucide-react";
import {
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar";
import type { MenuItem } from "@/types/global";

const menuItems: MenuItem[] = [
    {
        label: "Links",
        Icon: Link,
        href: "/",
    },
    {
        label: "Analytics",
        Icon: ChartColumn,
        href: "/analytics",
    },
    {
        label: "QR Codes",
        Icon: QrCode,
        href: "/qr-codes",
    }
];

export function NavContent() {
    return (
        <SidebarContent>
            <SidebarGroup>
                <SidebarGroupContent>
                    <SidebarMenu>
                        {menuItems.map(({ label, Icon, href }) => (
                            <SidebarMenuItem key={label}>
                                <SidebarMenuButton asChild>
                                    <a href={href}>
                                        <Icon />
                                        {label}
                                    </a>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        ))}
                    </SidebarMenu>
                </SidebarGroupContent>
            </SidebarGroup>
        </SidebarContent>
    );
}
