import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { QRCard } from "@/components/qr-code/qr-card";
import { BadgeCategory } from "@/components/shared/badge-category";
import { SearchBar } from "@/components/shared/searchbar";
import { BadgeCategoryError } from "@/components/templates/error/badge-category-error";
import { QrCardError } from "@/components/templates/error/qr-card-error";
import { BadgeCategoryPending } from "@/components/templates/pending/badge-category-pending";
import { QrCardPending } from "@/components/templates/pending/qr-card-pending";
import { API_TOKEN, getApiUrl } from "@/config/api";
import { LayoutMain } from "@/layouts/layout-main";
import type { Category, Link } from "@/types/global";

export function QrCodesPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

    const { isPending, isError, data } = useQuery<Link[]>({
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

    const {
        isPending: isPendingCategory,
        isError: isErrorCategory,
        data: dataCategory,
    } = useQuery<Category[]>({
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

    // Filtrar links por búsqueda y categoría
    const filteredLinks = data?.filter((link) => {
        const matchesSearch = link.slug.toLowerCase().includes(searchTerm.toLowerCase()) ||
            link.url.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = !selectedCategory || selectedCategory === "All" || link.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <LayoutMain>
            <h1 className="text-2xl font-bold">QR Codes</h1>
            <p className="text-muted-foreground">
                Manage and view all your shortened links here.
            </p>
            <div className="mt-4 space-y-4">
                <SearchBar value={searchTerm} onChange={setSearchTerm} />
                <div className="space-x-2 space-y-2">
                    <BadgeCategory
                        label="All"
                        total={filteredLinks?.length}
                        onClick={() => setSelectedCategory("All")}
                        isSelected={selectedCategory === "All" || selectedCategory === null}
                    />
                    {isPendingCategory ? (
                        <BadgeCategoryPending />
                    ) : isErrorCategory ? (
                        <BadgeCategoryError />
                    ) : (
                        dataCategory?.map(({ name, numberOfLinks }) => (
                            <BadgeCategory
                                key={name}
                                label={name}
                                total={numberOfLinks}
                                icon
                                onClick={() => setSelectedCategory(name)}
                                isSelected={selectedCategory === name}
                            />
                        ))
                    )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {isPending ? (
                        <QrCardPending />
                    ) : isError ? (
                        <QrCardError />
                    ) : filteredLinks && filteredLinks.length > 0 ? (
                        filteredLinks.map(({ slug, category, clicks, createdAt, updatedAt }) => (
                            <QRCard
                                key={slug}
                                link={slug}
                                category={category}
                                scans={clicks}
                                createdAt={createdAt}
                                updatedAt={updatedAt}
                            />
                        ))
                    ) : (
                        <div className="col-span-full text-center py-12">
                            <p className="text-muted-foreground">
                                No QR codes match your search criteria
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </LayoutMain>
    );
}
