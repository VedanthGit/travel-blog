import PostComment from "./PostComment";

const PostCommentListing = () => {
	return (
		<div className="flex flex-col ">
			<PostComment username="Sarah" commentText="Awesome! Enjoy travelling" />
			<PostComment
				username="Olivia"
				commentText="Awesome! Missing you already"
			/>
			<PostComment username="Johnny" commentText="You haven't tagged me mate" />
		</div>
	);
};

export default PostCommentListing;
