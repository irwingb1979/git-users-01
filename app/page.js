import Link from "next/link";
import { FaGithub } from "react-icons/fa";

async function fetchGitHubUsers() {
  const response = await fetch('http://api.github.com/search/users?q=irwin', {
    next: { revalidate: 60 }, // Revalidate every 60 seconds
  });
  if (!response.ok) {
    throw new Error('Failed to fetch GitHub users');
  }
  const data = await response.json();
  return data;
}
const HomePage = async () => {
  const users = await fetchGitHubUsers();

  return (
    <div>
      <h1 className="text-4xl font-bold mb-4">Welcome to My App</h1>
      <p className="text-lg">Github Users</p>
      <p className="p-4 pb-2 text-xs opacity-60 tracking-wide">Most played songs this week</p>
      <ul className="list bg-base-100_ rounded-box shadow-md">
        {users.items.map(user => (
          <li key={user.id} className="list-row">
            <div>
              <img className="size-10 rounded-box" src={user.avatar_url} alt={user.login} />
            </div>
            <div className="list-col-grow">
              <div>{user.login}</div>
              <Link href={`/${user.login}`}
                className="text-xs uppercase font-semibold opacity-60 hover:text-primary">View User Repos
                </Link>
            </div>

            <Link href={`https://github.com/${user.login}`} target="_blank" className="btn btn-square btn-ghost">
              <FaGithub />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default HomePage;