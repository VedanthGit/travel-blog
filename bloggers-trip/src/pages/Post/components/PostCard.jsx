import React from "react";
import PostHeader from "../molecules/post-card/PostHeader";
import PostContent from "../molecules/post-card/PostContent";
import PostCaption from "../molecules/post-card/PostCaption";
import PostCommentListing from "../molecules/post-card/PostCommentListing";
import PostActionButtons from "../molecules/post-card/PostActionButtons";
import PostCommentCreator from "../molecules/post-card/PostCommentCreator";

const PostCard = () => {
	return (
		<article className="flex flex-col w-100">
			<PostHeader profileName="Chad" />
			<PostContent />
			<PostActionButtons />
			<PostCaption
				username="Chad"
				text="Exploring the mountains with @alex today! Absolutely loving the views 🌄 #travel #adventure #mountains"
			/>
			<PostCommentListing />
			<PostCommentCreator />
		</article>
	);
};

export default PostCard;
