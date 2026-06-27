"use client";

import { useState } from "react";

export default function NameForm(){

     const [name, setName] = useState("");

    return(
        <div className="mt-8">

        <input
        type="text"
        placeholder="Въведи име"
        className="rounded border p-2 text-black"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <p className="mt-4">
        Здравей, {name}
      </p>
    </div>

    )
}