// Write your JS code here
// import BlogList from '../BlogList'
import './index.css'

const BlogItem = props => {
  const {BlogDetails} = props
  const {title, description, publishedDate} = BlogDetails
  // const {id} = blogsList
  // console.log(BlogDetails)
  return (
    <li>
      <div className="title-container">
        <div>
          <h1 className="title-head">{title}</h1>
          <p className="title-para">{description}</p>
        </div>
        <p className="title-time">{publishedDate}</p>
      </div>
      <hr />
    </li>
  )
}

export default BlogItem
