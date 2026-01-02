import { useQuery } from "@tanstack/react-query";
import { TrendingUp } from "lucide-react";
import { BadgeCategory } from "@/components/shared/badge-category";
import { OptionsLinkCard } from "@/components/shared/options-link-card";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export function LinkCard({
    link,
    slug,
    category,
    clicks,
    createdAt,
    updatedAt,
}: {
    link: string;
    slug: string;
    category: string;
    clicks: number;
    createdAt: string;
    updatedAt?: string;
}) {
    const { data: status = "Active" } = useQuery<string>({
        queryKey: ["status", link],
        queryFn: async () => {
            try {
                await fetch(link, { method: "HEAD", mode: "no-cors" });
                return "Active";
            } catch {
                return "Inactive";
            }
        },
    });

    return (
        <Card>
            <CardHeader>
                <div className="flex justify-between items-center mb-2">
                    <h3 className="text-lg font-semibold">{slug}</h3>
                    <OptionsLinkCard slug={slug} />
                </div>
                <p className="text-sm text-muted-foreground truncate">{link}</p>
            </CardHeader>
            <CardContent className="flex justify-between">
                <BadgeCategory icon label={category} />
                <BadgeCategory label={status} />
            </CardContent>
            <CardFooter className="flex flex-col space-y-2">
                <Separator />
                <div className="flex items-baseline justify-between w-full">
                    <div className="flex items-baseline gap-1.5">
                        <TrendingUp className="size-4 text-muted-foreground" />
                        <p className="text-2xl font-semibold">{clicks}</p>
                        <p className="text-sm text-muted-foreground">clicks</p>
                    </div>
                    <p className="text-sm text-muted-foreground">
                        {updatedAt ? updatedAt : createdAt}
                    </p>
                </div>
            </CardFooter>
        </Card>
    );
}
