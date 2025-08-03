async function fetchRepos(user) {
    const response = await fetch(`https://api.github.com/users/${user}/repos`);
    if (!response.ok) {
        throw new Error('Failed to fetch user repositories');
    }
    const data = await response.json();
    return data;
}

const Repos = async ({ user }) => {
    const repos = await fetchRepos(user);
    return (
        <div>
            <h1>Repositories for {user}</h1>
            <div className="overflow-x-auto rounded-box border border-base-content/5 shadow-md">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr className="bg-base-200">
                            <th>Repo Name</th>
                            <th>Description</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* row 1 */}
                        {repos.map(repo => (
                            <tr key={repo.id} className="hover:bg-base-100">
                                <td>{repo.name}</td>
                                <td>{repo.description || 'No description available'}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Repos;