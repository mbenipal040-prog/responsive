import React from 'react'
import { GiHummingbird } from "react-icons/gi";
import { IoIosSearch } from "react-icons/io";
import { CgProfile } from "react-icons/cg";

const NewProfile = () => {
  return (
    <div class="flex">
        <div class="flex">
      <h1 class="text-xl md:text-4xl">Mandeep.io</h1>
      <GiHummingbird class="text-xl md:text-4xl mt-1.5"/>
      </div>
      <div class="border rounded-xl w-24 md:w-60 ml-10 md:absolute right-30 mt-1.5">
        <IoIosSearch class="rotate-90  mt-1  ml-1"/>
      </div>
      <CgProfile class="text-2xl mt-1.5 ml-2 md:absolute right-23"/>
      <button class="text-md ml-1 md:absolute right-1 border rounded-xl mt-1.5 w-20">LOG IN</button>
    </div>
  )
}

export default NewProfile
