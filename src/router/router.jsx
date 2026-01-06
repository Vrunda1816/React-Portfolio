
import App from "../App";
import HomePage from "../pages/HomePage/HomePage";
import ProjectPage from "../pages/ProjectPage/ProjectPage";

import {createBrowserRouter} from 'react-router-dom'

const my_router = createBrowserRouter(
    [
        {
            element:<App /> ,
            children: [
                {
                    path: '/',
                    element: <HomePage /> 
                },
                {
                    path: '/projects',
                    element: <ProjectPage />
                }

            ]
        }
    ]
)

export default my_router;