import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import { Temporal } from "temporal-polyfill";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart";
import type { Link } from "@/types/global";

const chartConfig = {
    clicks: {
        label: "Links",
        color: "var(--chart-1)",
    },
};

export function OverviewChart({ links }: { links?: Link[] }) {
    const now = Temporal.Now.plainDateISO();
    const chartData = [];

    for (let i = 5; i >= 0; i--) {
        const monthDate = now.subtract({ months: i });
        const monthName = monthDate.toLocaleString("en-US", { month: "long" });

        const linksInMonth =
            links?.filter((link) => {
                const linkDate = Temporal.PlainDate.from(link.createdAt.split(" ")[0]);
                return (
                    linkDate.month === monthDate.month && linkDate.year === monthDate.year
                );
            }).length || 0;

        chartData.push({
            month: monthName,
            clicks: linksInMonth,
        });
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Analytics Overview</CardTitle>
                <CardDescription>
                    Click performance over the last 30 days
                </CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig}>
                    <AreaChart
                        accessibilityLayer
                        data={chartData}
                        margin={{
                            left: 12,
                            right: 12,
                        }}
                    >
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="month"
                            tickLine={false}
                            axisLine={false}
                            tickMargin={8}
                            tickFormatter={(value) => value.slice(0, 3)}
                        />
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent indicator="line" />}
                        />
                        <Area
                            dataKey="clicks"
                            type="natural"
                            fill="var(--color-clicks)"
                            fillOpacity={0.4}
                            stroke="var(--color-clicks)"
                        />
                    </AreaChart>
                </ChartContainer>
            </CardContent>
        </Card>
    );
}
