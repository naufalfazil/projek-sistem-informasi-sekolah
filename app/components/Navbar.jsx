import Link from "next/link";

export default function Navbar() {
    return(
        <nav className="border flex justify-center gap-8 py-4 mb-6 bg-blue-100 text-black font-bold">
            <Link href="/">About</Link>
            <Link href="/about">Home</Link>
            <Link href="/profil">Profile</Link>
        </nav>
    )
}