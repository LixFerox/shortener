import { Bar, BarChart, XAxis, YAxis } from "recharts";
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
    visitors: {
        label: "Visitors",
    },
    mobile: {
        label: "Mobile",
        color: "var(--chart-1)",
    },
    tablet: {
        label: "Tablet",
        color: "var(--chart-2)",
    },
    desktop: {
        label: "Desktop",
        color: "var(--chart-3)",
    },
    other: {
        label: "Other",
        color: "var(--chart-5)",
    },
};

export function DevicesChart({ links }: { links?: Link[] }) {
    const deviceCounts = links?.reduce((acc, link) => {
        const device = link.device?.toLowerCase() || "other";
        acc[device] = (acc[device] || 0) + 1;
        return acc;
    }, {} as Record<string, number>) || {};

    const chartData = [
        {
            browser: "mobile",
            visitors: deviceCounts.mobile || 0,
            fill: "var(--chart-1)"
        },
        {
            browser: "tablet",
            visitors: deviceCounts.tablet || 0,
            fill: "var(--chart-2)"
        },
        {
            browser: "desktop",
            visitors: deviceCounts.desktop || 0,
            fill: "var(--chart-3)"
        },
        {
            browser: "other",
            visitors: deviceCounts.other || 0,
            fill: "var(--chart-5)"
        },
    ].filter(item => item.visitors > 0);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Device Statistics</CardTitle>
                <CardDescription>Breakdown by device type</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig}>
                    <BarChart
                        accessibilityLayer
                        data={chartData}
                        layout="vertical"
                        margin={{
                            left: 0,
                        }}
                    >
                        <YAxis
                            dataKey="browser"
                            type="category"
                            tickLine={false}
                            tickMargin={10}
                            axisLine={false}
                            tickFormatter={(value) =>
                                chartConfig[value as keyof typeof chartConfig]?.label
                            }
                        />
                        <XAxis dataKey="visitors" type="number" hide />
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent hideLabel />}
                        />
                        <Bar dataKey="visitors" layout="vertical" radius={5} />
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
    );
}
