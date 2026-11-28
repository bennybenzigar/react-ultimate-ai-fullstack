import { useUser } from "../context/useUser"

function UserProfile(){

    const {user,updateUser}=useUser()

    function changeUserName(){
        updateUser({
            ...user,
             name: "Benny Benzigar"
        })
    }

     return (
    <section className="user-profile">
      <h2>User Profile</h2>

      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>

      <button type="button" onClick={changeUserName}>
        Update User Name
      </button>
    </section>
  )
}

export default UserProfile