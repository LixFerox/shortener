import { useEffect, useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const buildFallback = async (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`;
}

export function ProfileSettings({
    firstName,
    lastName,
    email,
}: {
    firstName: string;
    lastName: string;
    email: string;
}) {
    const [fallback, setFallback] = useState<string>("");

    useEffect(() => {
        buildFallback(firstName, lastName).then(setFallback);
    }, [firstName, lastName]);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Profile Information</CardTitle>
                <CardDescription>
                    Update your personal details and public profile
                </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
                <Avatar className="size-20 text-xl">
                    <AvatarFallback>{fallback}</AvatarFallback>
                </Avatar>
                <FieldGroup>
                    <div className="grid grid-cols-2 gap-6">
                        <Field>
                            <FieldLabel>First Name</FieldLabel>
                            <Input type="text" value={firstName} />
                        </Field>
                        <Field>
                            <FieldLabel>Last Name</FieldLabel>
                            <Input type="text" value={lastName} />
                        </Field>
                    </div>
                    <Field>
                        <FieldLabel>Email</FieldLabel>
                        <Input type="email" value={email} />
                    </Field>
                </FieldGroup>
            </CardContent>
            <CardFooter>
                <Button type="submit">Save Changes</Button>
            </CardFooter>
        </Card>
    );
}
