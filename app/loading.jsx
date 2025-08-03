const LoadingPage = () => {
    return (
        <div className="flex items-center justify-center h-screen">
            <button className="btn">
                <span className="loading loading-spinner"></span>
                loading
            </button>
        </div>
    );
}
export default LoadingPage;