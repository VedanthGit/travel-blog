import { SidebarProvider } from "@/components/ui/sidebar";
import AppSideBar from "../Homepage/components/AppSideBar";
import FeedHeader from "./components/feed/FeedHeader";
import Post from "../Post/pages/Post";


const FeedPage = () => {
	return (
		<SidebarProvider>
			<div className="flex min-h-screen">
				<AppSideBar />

				<div className="flex-1 flex flex-col">
					<FeedHeader />
					<Post />
				</div>
			</div>
		</SidebarProvider>
	);
};

export default FeedPage;
