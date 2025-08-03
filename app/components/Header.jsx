import Link from 'next/link';

const Header = () => {
    return (
        <div className="navbar shadow-sm">
            <div className="flex-1">
                <Link href="/" className="btn btn-ghost text-xl">Github Users</Link>
            </div>
            <div className="flex-none">
                <ul className="menu menu-horizontal px-1 gap-2">
                    <li><Link href="/about" className="btn btn-neutral">About</Link></li>
                    <li><Link href="/contact" className="btn btn-neutral">Contact</Link></li>
                </ul>
            </div>
        </div>
    );
}

export default Header;
