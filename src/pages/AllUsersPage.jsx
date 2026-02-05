import allUsers from "../data/users.json"

function AllUsersPage() {

  // import
  // map

  return (
    <div>
      
      <h3>These are all of our users</h3>

      <ul>
        {allUsers.map((eachUser) => {
          return (
            <li key={eachUser.id}>{eachUser.name}</li>
          )
        })}
      </ul>

    </div>
  )
}
export default AllUsersPage