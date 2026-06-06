function UserCard({ user }) {
  return (
    <div
      style={{
        border: "1px solid gray",
        margin: "10px",
        padding: "10px"
      }}
    >
      <h3>
        {user.firstName} {user.lastName}
      </h3>

      <p>{user.email}</p>
    </div>
  );
}

export default UserCard;