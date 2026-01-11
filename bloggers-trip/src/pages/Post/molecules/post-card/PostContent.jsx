import React from "react";
import IconButton from "../../atoms/IconButton";
import { User } from "lucide-react";

const PostContent = () => {
	return (
		<div className="relative w-full h-100 bg-amber-300">
			<img
				src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&auto=format&fit=crop&q=80"
				alt=""
                className="object-cover h-full w-full"
			/>

			<IconButton className="rounded-full absolute bottom-0.5 left-0.5 hover:bg-gray-300">
				<User />
			</IconButton>
		</div>
	);
};

export default PostContent;
