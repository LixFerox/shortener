import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export function SearchBar({ value, onChange }: { value: string; onChange: (value: string) => void }) {
    return (
        <div className="max-w-2xl">
            <div className="relative">
                <div className="text-muted-foreground pointer-events-none absolute inset-y-0 left-0 flex items-center justify-center pl-3 peer-disabled:opacity-50">
                    <Search className="size-4" />
                    <span className="sr-only">Search</span>
                </div>
                <Input
                    type="search"
                    placeholder="Search links by slug or URL..."
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="peer px-9 [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none [&::-webkit-search-results-button]:appearance-none [&::-webkit-search-results-decoration]:appearance-none"
                />
            </div>
        </div>
    );
}
