import { QRCode } from "@/components/qr-code/qr-code";
import { BadgeCategory } from "@/components/shared/badge-category";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export function QRCard({
    link,
    category,
    scans,
    createdAt,
    updatedAt,
    size,
}: {
    link: string;
    category: string;
    scans: number;
    createdAt: string;
    updatedAt?: string;
    size?: "L" | "M" | "Q" | "H";
}) {
    return (
        <Card>
            <CardContent className="m-auto">
                <QRCode value={`${window.location.origin}/${link}`} size={size} />
            </CardContent>
            <CardFooter className="flex flex-col items-start space-y-2">
                <Separator />
                <p className="text-sm font-medium">{link}</p>
                <div className="flex items-baseline gap-3 text-xs">
                    <BadgeCategory icon size="S" label={category} />
                    <p className="text-muted-foreground">
                        {updatedAt ? updatedAt : createdAt}
                    </p>
                </div>
                <div className="flex items-baseline gap-1.5">
                    <p className="text-2xl font-semibold">{scans}</p>
                    <p className="text-sm text-muted-foreground">scans</p>
                </div>
            </CardFooter>
        </Card>
    );
}
