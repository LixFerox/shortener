import { useQuery } from "@tanstack/react-query";
import { Globe, MousePointerClick, Tag } from "lucide-react";
import { Temporal } from "temporal-polyfill";
import { AnalyticCard } from "@/components/analytic/analytic-card";
import { DevicesChart } from "@/components/analytic/devices-chart";
import { OverviewChart } from "@/components/analytic/overview-chart";
import { TopLinks } from "@/components/analytic/top-links";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { API_TOKEN, getApiUrl } from "@/config/api";
import { LayoutMain } from "@/layouts/layout-main";
import type { Category, Link } from "@/types/global";

export function AnalyticsPage() {
    const { data } = useQuery<Link[]>({
        queryKey: ["links"],
        queryFn: async () => {
            const response = await fetch(getApiUrl(""), {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${API_TOKEN}`,
                },
            });
            return await response.json().then((res) => res.data.links);
        },
    });

    const { data: dataCategory } = useQuery<Category[]>({
        queryKey: ["categories"],
        queryFn: async () => {
            const response = await fetch(getApiUrl("categories"), {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${API_TOKEN}`,
                },
            });
            return await response.json().then((res) => res.data.categories);
        },
    });

    function rateMonthly() {
        const now = Temporal.Now.plainDateISO();

        const currentMonth =
            data?.filter((link) => {
                const linkDate = Temporal.PlainDate.from(link.createdAt.split(" ")[0]);
                return linkDate.month === now.month && linkDate.year === now.year;
            }).length || 0;

        const lastMonth =
            data?.filter((link) => {
                const linkDate = Temporal.PlainDate.from(link.createdAt.split(" ")[0]);
                const lastMonthDate = now.subtract({ months: 1 });
                return (
                    linkDate.month === lastMonthDate.month &&
                    linkDate.year === lastMonthDate.year
                );
            }).length || 0;

        if (lastMonth === 0) return 0;

        const rate = ((currentMonth - lastMonth) / lastMonth) * 100;
        return Number(rate.toFixed(1));
    }

    return (
        <LayoutMain>
            <h1 className="text-2xl font-bold">Analytics</h1>
            <p className="text-muted-foreground">
                Detailed insights and performance metrics
            </p>
            <div className="my-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <AnalyticCard
                    icon={MousePointerClick}
                    label="Total Clicks"
                    number={Number(data?.length)}
                    text="+20.1% from last month"
                />
                <AnalyticCard
                    icon={Tag}
                    label="Total Categories"
                    number={Number(dataCategory?.length)}
                    text="+15.3% from last month"
                />
                <AnalyticCard
                    icon={Globe}
                    label="Conversion Rate"
                    number={rateMonthly()}
                    text="+0.5% from last month"
                />
            </div>
            <Tabs defaultValue="overview" className="max-w-[800px]">
                <TabsList>
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="top-links">Top Links</TabsTrigger>
                    <TabsTrigger value="devices">Devices</TabsTrigger>
                </TabsList>
                <TabsContent value="overview">
                    <OverviewChart links={data} />
                </TabsContent>
                <TabsContent value="top-links">
                    <TopLinks links={data} />
                </TabsContent>
                <TabsContent value="devices">
                    <DevicesChart links={data} />
                </TabsContent>
            </Tabs>
        </LayoutMain>
    );
}
