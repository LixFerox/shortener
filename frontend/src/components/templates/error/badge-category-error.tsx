import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function BadgeCategoryError() {
    return (
        <Alert variant="destructive">
            <AlertTitle>Failed to load categories</AlertTitle>
            <AlertDescription>
                There was an error while fetching the badge categories. Please try again later.
            </AlertDescription>
        </Alert>
    )
}