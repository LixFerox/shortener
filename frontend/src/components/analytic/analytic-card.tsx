import type { LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export function AnalyticCard({ icon: Icon, label, number = 0, text }: { icon: LucideIcon; label: string, number: number; text: string }) {
    const safeNumber = Number.isNaN(number) ? 0 : number;

    return (
        <Card>
            <CardHeader className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">{label}</p>
                <Icon className="size-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <h2 className="text-2xl font-bold">{safeNumber}</h2>
                <p className="text-sm text-muted-foreground">{text}</p>
            </CardContent>
        </Card>
    )
}