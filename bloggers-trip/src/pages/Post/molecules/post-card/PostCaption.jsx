import { Link } from "react-router";

const PostCaption = ({ username, text }) => {
  return (
    <div className="flex items-start w-full">
      <Link
        to={`/profile`}
        className="font-semibold mr-2 hover:underline shrink-0"
      >
        {username}
      </Link>

      <p className="whitespace-pre-line text-sm leading-relaxed break-all">
        {text}
      </p>
    </div>
  );
};

export default PostCaption;
