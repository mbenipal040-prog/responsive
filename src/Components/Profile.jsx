import React from 'react'
import { GiHummingbird } from "react-icons/gi";
import { IoIosSearch } from "react-icons/io";
import { CgProfile } from "react-icons/cg";

const Profile = () => {
  return (
    <div class="flex">
      <h1 class="text-lg md:text-3xl ml-2">Mandeep.io</h1>
      <GiHummingbird class="mt-1 size-2 md:size-7"/>
      <div class=" border border-black h-6 w-60 rounded-2xl ml-155 mt-1">
      <IoIosSearch  class="ml-2 mt-1 rotate-90"/>
      </div>
      <CgProfile class="mt-0.5 size-6 ml-2"/>
      <button class="border border-black rounded-2xl h-7 w-20 ml-2 mt-0.5">LOG IN</button>
    </div>
  )
}

export default Profile
