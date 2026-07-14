import {
  FaBell,
  FaWallet,
  FaHeart,
  FaUserCircle,
} from "react-icons/fa";

function UserActions() {
  return (
    <div className="flex items-center gap-6">

      <button className="hover:text-blue-600 transition">
        <FaBell size={20} />
      </button>

      <button className="hover:text-blue-600 transition flex items-center gap-2">
        <FaWallet size={20} />
        <span className="hidden lg:block">
          Wallet
        </span>
      </button>

      <button className="hover:text-blue-600 transition">
        <FaHeart size={20} />
      </button>

      <button className="hover:text-blue-600 transition">
        <FaUserCircle size={28} />
      </button>

    </div>
  );
}

export default UserActions;