import { Link } from "lucide-react";
import { AuthForm } from "@/components/auth/auth-form";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

export function LoginPage() {
    return (
        <main className="h-screen flex flex-col items-center justify-center">
            <Card className="w-full max-w-sm">
                <CardHeader className="text-center">
                    <div className="w-fit mx-auto p-2 rounded-lg mb-4 bg-primary ">
                        <Link className="size-8 text-secondary" />
                    </div>
                    <CardTitle>Welcome back</CardTitle>
                    <CardDescription>Please sign in to your account</CardDescription>
                </CardHeader>
                <CardContent>
                    <AuthForm />
                </CardContent>
                <CardFooter>
                    <Button type="submit" form="auth-form" className="w-full">
                        Login
                    </Button>
                </CardFooter>
            </Card>
        </main>
    );
}
