import react from 'react';






const UserCard = ({ user }) => {
  return (
    <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow">

      {/* Profile Header */}
      <div className="bg-gradient-to-red from-indigo-500 to-purple-600 p-6 text-center">

        <div className="w-20 h-20 mx-auto rounded-full bg-white flex items-center justify-center text-3xl font-bold text-indigo-600 uppercase">
          {user.name.firstname[0]}
          {user.name.lastname[0]}
        </div>

        <h2 className="text-2xl font-bold text-white mt-3 capitalize">
          {user.name.firstname} {user.name.lastname}
        </h2>

        <p className="text-indigo-100 text-sm">
          @{user.username}
        </p>

      </div>

      {/* User Information */}
      <div className="p-6 space-y-5">

        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase">
            Email Address
          </p>
          <p className="text-gray-800 font-medium">
            {user.email}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase">
            Phone Number
          </p>
          <p className="text-gray-800 font-medium">
            {user.phone}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase">
            Address
          </p>
          <p className="text-gray-800 font-medium capitalize">
            {user.address.number}, {user.address.street}
          </p>
          <p className="text-gray-500 text-sm capitalize">
            {user.address.city} - {user.address.zipcode}
          </p>
        </div>

        <div className="border-t pt-4 flex justify-between items-center">
          <span className="text-sm text-gray-400">User ID</span>
          <span className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-sm font-semibold">
            #{user.id}
          </span>
        </div>

      </div>
    </div>
  );
};

export default UserCard;
