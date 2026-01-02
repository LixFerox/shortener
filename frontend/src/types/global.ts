import type { LucideIcon } from "lucide-react";

export type MenuItem = {
    label: string;
    Icon: LucideIcon
    href: string;
}

export type QR = {
    link: string;
    category: string;
    scans: number;
    createdAt: string;
    size?: "L" | "M" | "Q" | "H";
}

export type AccountProfile = {
    email: string;
    firstName: string;
    lastName: string;
}

export type Link = {
    url: string;
    slug: string;
    category: string;
    clicks: number;
    device: string;
    createdAt: string;
    updatedAt?: string;
}

export type Category = {
    id: string;
    name: string;
    numberOfLinks: number;
}