import { NavContent } from "@/components/navigation/controller/nav-content";
import { NavFooter } from "@/components/navigation/controller/nav-footer";
import { NavHeader } from "@/components/navigation/controller/nav-header";
import { Sidebar } from "@/components/ui/sidebar";
export function AppSidebar() {
    return (
        <Sidebar>
            <NavHeader />
            <NavContent />
            <NavFooter />
        </Sidebar>
    );
}
