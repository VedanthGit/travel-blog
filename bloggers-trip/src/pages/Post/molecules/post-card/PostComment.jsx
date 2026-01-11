import { Link } from "react-router"


const PostComment = (props) => {
    const {username, commentText} = props
  return (
    <div className="flex items-center w-full">
        <Link to={`/profile`} className="font-semibold mr-2 hover:underline shrink-0">{username}</Link>
        <p className="whitespace-pre-line text-sm leading-relaxed break-all">{commentText}</p>
    </div>
  )
}

export default PostComment