import Link from "next/link";

export default function Navbar(){
    return(
        <nav className="flex gap-6 border-b p-4">
            <Link href="/">
        Начало
      </Link>

      <Link href="/about">
        About
      </Link>

       <Link href="/contact">
        Contact
      </Link>

      <Link href="/users">
        Users
      </Link>
        </nav>
        

    );
}