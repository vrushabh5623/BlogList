// Write your JS code here
import BlogItem from '../BlogItem'
import './index.css'

const BlogList = props => {
  const {blogListItem} = props
  // const {id} = blogsList
  console.log(blogListItem)
  return (
    <div>
      <ul className="ul-list">
        {blogListItem.map(eachItem => (
          <BlogItem BlogDetails={eachItem} key={eachItem.id} />
        ))}
      </ul>
    </div>
  )
}

export default BlogList
