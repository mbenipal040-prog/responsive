import React from 'react'
import Image from '../../public/image.png'
import Javascript from '../../public/script.png'
import C from '../../public/language.png'
import language from '../../public/c++.png' 
import Express from '../../public/express.png'
import Java from '../../public/java.png'

function Cards( ) {
  return (
    <div class="grid grid-cols-1 md:grid-cols-3">
    <div class="bg-blue-200 rounded-2xl w-80 m-7 ">
      <img src={Image} class="h-48 w-80 rounded-xl"/>
      <h1 class="text-xl font-bold ml-2">React js</h1>
      <p class="text-sm ml-2 pb-2">React is not a programming language- it is a free, open source Javascript library developed by Meta for building user interfaces.</p>
    </div>
    <div class="bg-green-200 rounded-2xl w-80 m-7">
        <img src={Javascript} class="h-48 w-80 rounded-xl"/>
        <h1 class="text-xl font-bold ml-2">Javascript</h1>
        <p class="text-sm ml-2 pb-2">JavaScript (JS) is a high-level programming language and one of the core technologies of the web, working alongside HTML and CSS to create interactive and dynamic websites.</p>
    </div>
    <div class="bg-pink-200 rounded-2xl w-80 m-7">
        <img src={C} class="h-48 w-80 rounded-xl" />
        <h1 class="text-xl font-bold ml-2">C</h1>
        <p class="text-sm ml-2 pb-2">C is a general-purpose, procedural programming language created by Dennis Ritchie at Bell Labs in 1972.</p>
    </div>
    <div class="bg-blue-200 rounded-2xl w-80 m-7">
        <img src={language} class="h-48 w-80 rounded-xl"/>
        <h1 class="text-xl font-bold ml-2">C++</h1>
        <p class="text-sm ml-2 pb-2">C++ is a high-performance, general-purpose programming language created by Bjarne Stroustrup and first released in 1985 as an extension of the C language.</p>
    </div>
    <div class="bg-green-200 rounded-2xl w-80 m-7">
        <img src={Express} class="h-48 w-80 rounded-xl" />
        <h1 class="text-xl font-bold ml-2">Express js</h1>
        <p class="text-sm ml-2 pb-2">Express.js is not a programming language; it is a minimalist, open-source backend web application framework for Node.js, written entirely in JavaScript.</p>
    </div>
    <div class="bg-pink-200 rounded-2xl w-80 m-7">
        <img src={Java} class="h-48 w-80 rounded-xl"/>
        <h2 class="text-xl font-bold ml-2">Java</h2>
        <p class="text-sm ml-2 pb-2">Java is a high-level, object-oriented programming language designed to let developers write code once and run it anywhere.</p>
    </div>
    </div>
  )
}

export default Cards
