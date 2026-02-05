import allUsers from "../data/users.json"
import { Link } from "react-router-dom"

function AllUsersPage() {

  // import
  // map

  return (
    <div>
      
      <h3>These are all of our users</h3>

      <div>
        {allUsers.map((eachUser) => {
          return (
            <p>
              <Link to={`/user-details/${eachUser.name}`}>{eachUser.name}</Link>
            </p>
          )
        })}
      </div>

    </div>
  )
}
export default AllUsersPage