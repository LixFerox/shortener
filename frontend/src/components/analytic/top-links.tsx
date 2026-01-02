import { TopLinksCard } from "@/components/analytic/top-links-card";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { Link } from "@/types/global";

export function TopLinks({ links }: { links?: Link[] }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Top Performing Links</CardTitle>
                <CardDescription>Your most clicked shortened URLs</CardDescription>
            </CardHeader>
            <CardContent>
                {
                    links?.slice(0, 5).map((link, index) => (
                        <div key={link.slug}>
                            <TopLinksCard
                                position={index + 1}
                                link={link.url}
                                text={`Conversion: ${(
                                    (link.clicks / 10000) *
                                    100
                                ).toFixed(2)}%`}
                                clicks={link.clicks}
                            />
                            {index < 4 && <Separator className="my-2" />}
                        </div>
                    ))
                }
            </CardContent>
        </Card>
    );
}