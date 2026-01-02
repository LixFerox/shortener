import { useForm } from "@tanstack/react-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { url, z } from "zod";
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
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { API_TOKEN, getApiUrl } from "@/config/api";
import type { Category } from "@/types/global";

const formSchema = z.object({
    slug: z.string().min(1, "Slug is required"),
    url: url("Invalid URL").min(1, "URL is required"),
    category: z.string().min(1, "Category is required"),
    device: z.string(),
});

export function CreateLink({ categories }: { categories?: Category[] }) {
    const getDeviceType = () => {
        const userAgent = navigator.userAgent;
        if (/mobile/i.test(userAgent)) return "Mobile";
        if (/tablet/i.test(userAgent)) return "Tablet";
        return "Desktop";
    }
    async function getCategoryByName(name: string) {
        const category = categories?.find((cat) => cat.name === name);
        return Number(category ? category.id : null);
    }
    const form = useForm({
        defaultValues: {
            slug: "",
            url: "",
            category: "",
            device: "",
        },
        validators: {
            onSubmit: formSchema,
        },
        onSubmit: async ({ value }) => {


            mutation.mutate({
                slug: value.slug,
                url: value.url,
                categoryId: await getCategoryByName(value.category),
                device: getDeviceType(),
            });
        },
    });
    const queryClient = useQueryClient();
    const [open, setOpen] = useState(false);
    const mutation = useMutation({
        mutationFn: async (newLink: {
            slug: string;
            url: string;
            categoryId: number | null;
            device: string;
        }) => {
            const response = await fetch(getApiUrl(""), {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${API_TOKEN}`,
                },
                body: JSON.stringify(newLink),
            });
            return response.json();
        },
        onSuccess: () => {
            form.reset();
            queryClient.invalidateQueries({ queryKey: ["links"] });
            toast.success("Link created successfully!");
            setOpen(false);
        },
        onError: () => {
            toast.error("Failed to create link. Please try again.");
        },
    });

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <form
                id="create-link-form"
                onSubmit={(e) => {
                    e.preventDefault();
                    form.handleSubmit();
                }}
            >
                <DialogTrigger asChild>
                    <Button>
                        <Plus className="mr-1" />
                        Create Link
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Create New Link</DialogTitle>
                        <DialogDescription>
                            Fill in the details below to create a new link.
                        </DialogDescription>
                    </DialogHeader>
                    <FieldGroup>
                        <form.Field
                            name="url"
                            // biome-ignore lint/correctness/noChildrenProp: We need to use children prop here
                            children={(field) => {
                                const isInvalid =
                                    field.state.meta.isTouched && !field.state.meta.isValid;
                                return (
                                    <Field>
                                        <FieldLabel htmlFor={field.name}>Link URL</FieldLabel>
                                        <Input
                                            id={field.name}
                                            name={field.name}
                                            value={field.state.value}
                                            onBlur={field.handleBlur}
                                            onChange={(e) => field.handleChange(e.target.value)}
                                            type="text"
                                            placeholder="https://example.com"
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
                        <form.Field
                            name="slug"
                            // biome-ignore lint/correctness/noChildrenProp: We need to use children prop here
                            children={(field) => {
                                const isInvalid =
                                    field.state.meta.isTouched && !field.state.meta.isValid;
                                return (
                                    <Field>
                                        <FieldLabel htmlFor={field.name}>Slug</FieldLabel>
                                        <Input
                                            id={field.name}
                                            name={field.name}
                                            value={field.state.value}
                                            onBlur={field.handleBlur}
                                            onChange={(e) => field.handleChange(e.target.value)}
                                            type="text"
                                            placeholder="your-slug"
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
                        <form.Field
                            name="category"
                            // biome-ignore lint/correctness/noChildrenProp: We need to use children prop here
                            children={(field) => {
                                const isInvalid =
                                    field.state.meta.isTouched && !field.state.meta.isValid;
                                return (
                                    <Field>
                                        <FieldLabel htmlFor={field.name}>Category</FieldLabel>
                                        <Select
                                            onValueChange={field.handleChange}
                                            value={field.state.value}
                                        >
                                            <SelectTrigger className="w-[180px]">
                                                <SelectValue placeholder="Select a category" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectGroup>
                                                    {categories?.map(({ name }) => (
                                                        <SelectItem key={name} value={name}>
                                                            {name}
                                                        </SelectItem>
                                                    ))}
                                                </SelectGroup>
                                            </SelectContent>
                                        </Select>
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
                        <Button type="submit" form="create-link-form">
                            Create Link
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </form>
        </Dialog>
    );
}
