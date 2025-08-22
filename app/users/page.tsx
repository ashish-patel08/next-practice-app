"use client";
import React, { useEffect, useState } from "react";

interface UserDetails {
  id: number;
  name: string;
  email: string;
}
const UserPage = () => {
  const [useData, setUseData] = useState<UserDetails[]>();
  const handleuserDetails = async () => {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users/5"
    );
    console.log(response);
    if (!response.ok) {
      throw new Error("Failed to fetch user details");
    }
    const data: UserDetails = await response.json();
    console.log(data);
    setUseData([data]);
  };
  useEffect(() => {
    handleuserDetails();
  }, []);
  console.log(useData);
  return (
    <div>
      <h1>User Detail</h1>
      {useData?.map((user) => (
        <div key={user.id} className="border p-4 mb-4">
          <h2 className="text-xl font-bold">{user.name}</h2>
          <p className="text-gray-700">Email: {user.email}</p>
          <p className="text-gray-700">ID: {user.id}</p>
        </div>
      ))}
    </div>
  );
};

export default UserPage;
