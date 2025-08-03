import Repos from '../components/Repos';
const UserRepos = ({ params }) => {
    const { user } = params;

    return (
        <div>

            <h1 className="text-2xl font-bold">User Repositories for {user}</h1>
            <Repos user={user} />
        </div>
    );
}

export default UserRepos;