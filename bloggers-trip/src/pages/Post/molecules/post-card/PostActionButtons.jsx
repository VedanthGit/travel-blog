import React from "react";
import IconButton from "../../atoms/IconButton";
import { Bookmark, Heart, MessageCircle, Send } from "lucide-react";

const PostActionButtons = () => {
	return (
		<div className="flex items-center justify-between p-2">
			<div className="flex items-center gap-1">
				<IconButton>
					<Heart className="text-white" />
				</IconButton>
				<IconButton>
					<MessageCircle className="text-white" />
				</IconButton>
				<IconButton>
					<Send className="text-white" />
				</IconButton>
			</div>
			<IconButton>
				<Bookmark className="text-white" />
			</IconButton>
		</div>
	);
};

export default PostActionButtons;
