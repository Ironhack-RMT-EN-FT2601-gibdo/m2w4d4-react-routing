import allUsers from "../data/users.json"

import { useParams } from "react-router-dom"

function UserDetailsPage() {

  // useParams when invoked gives us the info in the dynamic paths
  const params = useParams()
  console.log(params)

  let foundUser = allUsers.find((eachUser) => {
    return eachUser.name === params.username
  })
  // how can I get the name in the URL so we can find it inside the json?

  return (
    <div>
      
      <h3>Here you can see info about user: {foundUser.name} </h3>

      <div>
        <h4>Name: {foundUser.name}</h4>
        <h4>Location: {foundUser.location}</h4>
        <h4>Course: {foundUser.course}</h4>
      </div>

    </div>
  )
}
export default UserDetailsPage