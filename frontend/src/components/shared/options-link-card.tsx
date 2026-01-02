import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Copy, EllipsisVertical, ExternalLink, Trash } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { API_TOKEN, getApiUrl } from "@/config/api";

export function OptionsLinkCard({ slug }: { slug: string }) {
    const queryClient = useQueryClient();

    const deleteMutation = useMutation({
        mutationFn: async (slug: string) => {
            const response = await fetch(getApiUrl(slug), {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${API_TOKEN}`,
                },
            });
            return response.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["links"] });
            toast.success("Link deleted successfully!");
        },
        onError: () => {
            toast.error("Failed to delete link.");
        },
    });

    const copyToClipboard = async (text: string) => {
        const url = `${window.location.origin}/${text}`;
        try {
            await navigator.clipboard.writeText(url);
            toast.success("Link copied to clipboard!");
        } catch (_) {
            toast.error("Failed to copy link.");
        }
    }
    const openLink = () => {
        const slugLink = String(slug).replace(/^\/+/, "")
        const url = new URL(`/${slugLink}`, window.location.origin).toString()
        console.log("url", url)
        window.open(url, "_blank", "noopener,noreferrer")
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                    <EllipsisVertical />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuGroup>
                    <DropdownMenuItem
                        onClick={() => openLink()}
                    >
                        <ExternalLink className="mr-2 size-4" />
                        Open Link
                    </DropdownMenuItem>
                    <DropdownMenuItem
                        onClick={() => copyToClipboard(slug)}
                    >
                        <Copy className="mr-2 size-4" />
                        Copy Link
                    </DropdownMenuItem>
                    <DropdownMenuItem
                        variant="destructive"
                        onClick={() => deleteMutation.mutate(slug)}
                        disabled={deleteMutation.isPending}
                    >
                        <Trash className="mr-2 size-4" />
                        Delete Link
                    </DropdownMenuItem>
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
