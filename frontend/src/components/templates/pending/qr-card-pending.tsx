import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

export function QrCardPending() {
    return (
        <Card>
            <CardContent className="m-auto">
                <Skeleton className="h-32 w-32" />
            </CardContent>
            <CardFooter className="flex flex-col items-start space-y-2">
                <Separator />
                <Skeleton className="h-4 w-3/4" />
                <div className="flex items-baseline gap-3 text-xs">
                    <Skeleton className="h-3 w-20" />
                    <Skeleton className="h-3 w-24" />
                </div>
                <div className="flex items-baseline gap-1.5">
                    <Skeleton className="h-8 w-12" />
                    <Skeleton className="h-4 w-16" />
                </div>
            </CardFooter>
        </Card>
    );
}
