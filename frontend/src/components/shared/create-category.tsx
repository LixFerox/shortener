import { useForm } from "@tanstack/react-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Settings2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { API_TOKEN, getApiUrl } from "@/config/api";

const formSchema = z.object({
    name: z.string().min(1, "Name is required"),
});

export function CreateCategory() {
    const [open, setOpen] = useState(false);
    const form = useForm({
        defaultValues: {
            name: "",
        },
        validators: {
            onSubmit: formSchema,
        },
        onSubmit: async ({ value }) => {
            mutation.mutate({ name: value.name });
        },
    });
    const queryClient = useQueryClient();
    const mutation = useMutation({
        mutationFn: async (newCategory: { name: string }) => {
            const response = await fetch(getApiUrl("categories"), {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${API_TOKEN}`,
                },
                body: JSON.stringify(newCategory),
            });
            return response.json();
        },
        onSuccess: () => {
            form.reset();
            queryClient.invalidateQueries({ queryKey: ["categories"] });
            toast.success("Category created successfully!");
            setOpen(false);
        },
        onError: () => {
            toast.error("Failed to create category. Please try again.");
        },
    });

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <form
                id="create-category-form"
                onSubmit={(e) => {
                    e.preventDefault();
                    form.handleSubmit();
                }}
            >
                <DialogTrigger asChild>
                    <Button variant="outline">
                        <Settings2 />
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Create New Category</DialogTitle>
                        <DialogDescription>
                            Fill in the details below to create a new category.
                        </DialogDescription>
                    </DialogHeader>
                    <FieldGroup>
                        <form.Field
                            name="name"
                            // biome-ignore lint/correctness/noChildrenProp: We need to use children prop here
                            children={(field) => {
                                const isInvalid =
                                    field.state.meta.isTouched && !field.state.meta.isValid;
                                return (
                                    <Field>
                                        <FieldLabel htmlFor={field.name}>Category Name</FieldLabel>
                                        <Input
                                            id={field.name}
                                            name={field.name}
                                            value={field.state.value}
                                            onBlur={field.handleBlur}
                                            onChange={(e) => field.handleChange(e.target.value)}
                                            type="text"
                                            placeholder="Enter category name"
                                            autoComplete="off"
                                            aria-invalid={isInvalid}
                                        />
                                        {isInvalid && (
                                            <FieldError errors={field.state.meta.errors} />
                                        )}
                                    </Field>
                                );
                            }}
                        />
                    </FieldGroup>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button type="submit" form="create-category-form">
                            Create Category
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </form>
        </Dialog>
    );
}
