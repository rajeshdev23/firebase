import React, { useEffect, useState } from "react";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { firebaseApp } from "../context/Firebase";
import { getDatabase, ref, onValue } from "firebase/database";
import { Link } from "react-router-dom";

const auth = getAuth(firebaseApp);
const database = getDatabase(firebaseApp);

const ChatList = () => {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Listen for current logged-in user
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) setCurrentUser(user);
      setLoading(false); // stop loading once auth state is known
    });
    return () => unsubscribe();
  }, []);

  // Fetch users from Realtime Database
  useEffect(() => {
    if (!currentUser) return;
    const usersRef = ref(database, "users");
    const unsubscribe = onValue(usersRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const allUsers = Object.entries(data)
          .map(([uid, user]) => ({ uid, ...user })) 
          .filter((u) => u.email !== currentUser.email); 


          
        setUsers(allUsers);
      } else {
        setUsers([]);
      }
    });

    return () => unsubscribe();
  }, [currentUser]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading...
      </div>
    );
  }


  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6">
      <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
        Available Users
      </h1>

      {users.length === 0 ? (
        <p className="text-center text-gray-500">No users found...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {users.map((user) => (
            <Link
              to={`/chat/${user.uid}`}
              key={user.uid}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition flex flex-col justify-between"
            >
              <div>
                <h3 className="text-xl font-semibold text-gray-800">
                  {user.name || "Unnamed User"}
                </h3>
                <p className="text-gray-500">{user.email}</p>
              </div>
              <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl transition">
                Chat Now
              </button>
            </Link>
          ))}
        </div>
      )}

    </div>
  );
};
export default ChatList;
