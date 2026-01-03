import React from 'react'

const page = () => {
  return (
    <div>
      <figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="/hassan.jpg" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
        “Here is a simple explanation in English about Artificial Intelligence:

Artificial Intelligence is a modern technology.
It is also called AI.
AI helps machines think and work like humans.
It is used in computers, mobile phones, and robots.
AI can learn from data and answer questions.
It makes our work easy and fast.
AI is very useful in daily life.
It is an important technology for the future.

If you want it even easier or for a specific class level, tell me 🙂.”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
        HASSAN HAMAD RASOOL
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        Staff Engineer, Al PAIB, DEVELOPER
      </div>
    </figcaption>
  </div>
</figure>
    </div>
  )
}

export default page
