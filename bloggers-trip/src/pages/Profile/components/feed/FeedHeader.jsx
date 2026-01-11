import { SidebarTrigger } from "@/components/ui/sidebar";
import { Menu } from "lucide-react";
import React from "react";

const FeedHeader = () => {
	return (
		<div className="flex items-center gap-3 p-4">
			<SidebarTrigger>
				<Menu className="h-5 w-5" />
			</SidebarTrigger>
		</div>
	);
};

export default FeedHeader;
