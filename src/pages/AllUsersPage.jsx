import allUsers from "../data/users.json"
import { Link } from "react-router-dom"

import { useSearchParams } from "react-router-dom"

function AllUsersPage() {

  const [searchParams, setSearchParams] = useSearchParams()
  const course = searchParams.get("course")
  console.log(course)

  // import
  // map

  const handleSelectCourse = (event) => {
    console.log(event.target.value)
    setSearchParams({course: event.target.value})
  }

  return (
    <div>
      
      <h3>These are all of our users</h3>

      <h5>Filter by course!</h5>
      <select onChange={handleSelectCourse}>
        <option value="web">Web Dev</option>
        <option value="data">Data</option>
        <option value="ux">UX / UI</option>
      </select>

      <div>
        {allUsers
        .filter((eachUser) => {
          return eachUser.course === course
        })
        .map((eachUser) => {
          return (
            <p key={eachUser.id}>
              <Link to={`/user-details/${eachUser.id}`}>{eachUser.name}</Link>
            </p>
          )
        })}
      </div>

    </div>
  )
}
export default AllUsersPage