import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Tag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { API_TOKEN, getApiUrl } from "@/config/api";

const generateSize = async (size?: "S" | "M" | "L") => {
    try {
        const sizeMap = {
            S: "px-3 py-1",
            M: "px-4 py-1.5",
            L: "px-5 py-2",
        };
        return sizeMap[size || "M"];
    } catch (_) {
        return "";
    }
};

export function BadgeCategory({
    size,
    icon,
    label,
    total,
    type = "default",
    onClick,
    isSelected = false,
}: {
    type?: "default" | "muted";
    size?: "S" | "M" | "L";
    icon?: boolean;
    label: string;
    total?: number;
    onClick?: () => void;
    isSelected?: boolean;
}) {
    const queryClient = useQueryClient();

    const deleteMutation = useMutation({
        mutationFn: async (label: string) => {
            const response = await fetch(getApiUrl(`categories/${label}`), {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${API_TOKEN}`,
                },
            });
            return response.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["categories"] });
            toast.success("Category deleted successfully!");
        },
        onError: () => {
            toast.error("Failed to delete category.");
        },
    });
    const [sizeClass, setSizeClass] = useState<string>("");
    useEffect(() => {
        generateSize(size).then(setSizeClass);
    }, [size]);

    if (!sizeClass) return null;

    return (
        <Badge
            className={`${sizeClass} rounded-sm ${onClick ? 'cursor-pointer hover:bg-primary/80' : ''} ${isSelected ? 'ring-2 ring-primary' : ''}`}
            onClick={onClick}
        >
            {icon && <Tag className="mr-2" />}
            {label}
            {total !== undefined && <span className="ml-2">{total}</span>}
            {type === "muted" ? (
                <button
                    type="submit"
                    onClick={(e) => {
                        e.stopPropagation();
                        deleteMutation.mutate(label);
                    }}
                >
                    <X className="size-4 ml-2" />
                </button>
            ) : null}
        </Badge>
    );
}
