function Profile(props) {
  return (
    <div>
      
      <h3>Welcome to your profile</h3>
      <div>
        <h4>Name: {props.userProfile.name}</h4>
        <p>Location: {props.userProfile.location}</p>
        <p>Course: {props.userProfile.course}</p>
      </div>

    </div>
  )
}
export default Profile