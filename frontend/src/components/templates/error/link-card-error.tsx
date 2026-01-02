import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function LinkCardError() {
    return (
        <Alert variant="destructive">
            <AlertTitle>Failed to load links</AlertTitle>
            <AlertDescription>
                There was an error while fetching the links. Please try again later.
            </AlertDescription>
        </Alert>
    )
}