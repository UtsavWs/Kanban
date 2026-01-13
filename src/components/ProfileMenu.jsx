

const ProfileMenu = ({ open }) => {
  if (!open) return null;

  return (
    <div className="absolute right-0 top-15 w-75 rounded-lg p-3 shadow-lg z-999" onClick={(e) => e.stopPropagation()}>
      <p className="profile-data">Name: Utsav Chatrola</p>
      <p className="profile-data">Email: ustav.chatrola.w@gmail.com</p>
      <p>Contact: +91 99741 83761</p>
    </div>
  );
};

export default ProfileMenu;