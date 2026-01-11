import { Ellipsis } from "lucide-react";
import IconButton from "../../atoms/IconButton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Link } from "react-router";

const PostHeader = ({profileName}) => {
	return (
		<div className="flex items-center justify-between">
			<div className="flex items-center gap-2 p-1">
				<Link to={`/profile`}>
					<Avatar className="w-12 h-12">
						<AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
						<AvatarFallback>CN</AvatarFallback>
					</Avatar>
				</Link>
				<Link to={`/profile`}>
					<p>{profileName}</p>
				</Link>
				<p>•</p>
				<p>3d</p>
			</div>

			<div>
				<IconButton>
					<Ellipsis className="text-white" />
				</IconButton>
			</div>
		</div>
	);
};

export default PostHeader;
