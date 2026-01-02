import { ProfileSettings } from "@/components/settings/profile-settings";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LayoutMain } from "@/layouts/layout-main";
import type { AccountProfile } from "@/types/global";

const accountProfile: AccountProfile = {
    email: "admin@mydomain.com",
    firstName: "Admin",
    lastName: "User",
}

export function SettingsPage() {
    return (
        <LayoutMain>
            <h1 className="text-2xl font-bold">Settings</h1>
            <p className="text-muted-foreground">
                Manage your account and profile settings.
            </p>
            <Tabs defaultValue="profile" className="mt-6 max-w-[800px]">
                <TabsList>
                    <TabsTrigger value="profile">Profile</TabsTrigger>
                </TabsList>
                <TabsContent value="profile">
                    <ProfileSettings
                        firstName={accountProfile.firstName}
                        lastName={accountProfile.lastName}
                        email={accountProfile.email} />
                </TabsContent>
            </Tabs>
        </LayoutMain>
    );
}
