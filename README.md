# Next.js GitHub User Search App

This is a simple Next.js application that demonstrates fetching data from the GitHub API and displaying a list of users. The app is styled using [Tailwind CSS](https://tailwindcss.com/) and [DaisyUI](https://daisyui.com/), providing a clean and modern user interface.

## 🖥️ Demo

You can explore the live demo at the following link: [Live Demo](https://git-users-01.onrender.com).

## Features

- **GitHub API Integration**: Fetches a list of users from the GitHub Search API.
- **Server-Side Data Fetching**: Utilizes Next.js's server components to fetch data on the server, improving performance and SEO.
- **Client-Side Revalidation**: The data is configured to revalidate every 60 seconds, ensuring the list of users stays up-to-date.
- **Responsive Design**: Styled with Tailwind CSS and DaisyUI, the app provides a responsive layout that looks great on various screen sizes.
- **Reusable Components**: The application structure encourages the use of reusable components for a clean and maintainable codebase.

## Technologies Used

- [Next.js](https://nextjs.org/)
- [React](https://reactjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [DaisyUI](https://daisyui.com/)
- [react-icons](https://react-icons.github.io/react-icons/) (for the GitHub icon)

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites

- [Node.js](https://nodejs.org/en/) (version 18 or higher recommended)
- `npm` or `yarn`

### Installation

1.  Clone the repository to your local machine:

    ```bash
    git clone [your-repository-url]
    cd [your-project-directory]
    ```

2.  Install the dependencies:

    ```bash
    npm install
    # or
    yarn install
    ```

3.  Run the development server:

    ```bash
    npm run dev
    # or
    yarn dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Project Structure

- `app/` - The root of the Next.js App Router.
- `app/page.jsx` - The main component that fetches and displays the user list.
- `app/globals.css` - Global styles, including Tailwind CSS directives.
- `public/` - Static assets like images.

## Deployment

This application can be easily deployed to a variety of hosting platforms, such as [Vercel](https://vercel.com/) or [Render](https://render.com/). The build process is handled automatically by Next.js.

1.  Build the project for production:

    ```bash
    npm run build
    # or
    yarn build
    ```

2.  Start the production server:

    ```bash
    npm run start
    # or
    yarn start
    ```

## License

This project is open-source and available under the MIT License.