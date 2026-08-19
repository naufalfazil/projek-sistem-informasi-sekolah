export default function About() {
    return (
        <div className="flex justify-center">
        <form className="flex flex-col gap-3 w-72 py-4">
            <input type="email" placeholder="masukan email"/>
            <input type="password" placeholder="masukan password"/>
        </form>
        </div>
    )
}