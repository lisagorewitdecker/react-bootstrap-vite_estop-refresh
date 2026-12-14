import { createBrowserRouter } from 'react-router-dom';
import Home from "./pages/Home";
import About from "./pages/About";
import Testimonials from './pages/Testimonials';
import Services from "./pages/Services";
import NotFound from "./pages/NotFound";
import Schedule from "./pages/Schedule";
import Contact from "./pages/Contact";
import BlogPage from "./pages/BlogPage";
import BlogPostDetail from './pages/BlogPostDetail';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsService from './pages/TermsService';
import Sitemap from './pages/Sitemap';
import DMVCourses from "./pages/DMVCourses";

const router = createBrowserRouter([
    {
        'path': '/',
        element: <Home/>,
    },
    {
        "path": '/about',
        element: <About/>,
    },
    {
        path: '/testimonials',
        element: <Testimonials/>,
    },
    {
        'path': '/services',
        element: <Services/>,
    },
    {
        'path': '/dmv-courses',
        element: <DMVCourses/>,
    },
    {
        'path': '/schedule',
        element: <Schedule/>,
    },
    {
        'path': '/contact',
        element: <Contact/>,
    },
    {
        'path': '/blog',
        element: <BlogPage/>,
    },
    {
        'path': '/blog/:id',
        element: <BlogPostDetail/>,
    },
    {
        path: '/privacy-policy',
        element: <PrivacyPolicy/>,
    },
    {
        path: '/terms-of-service',
        element: <TermsService/>,
    },
    {
        path: '/sitemap',
        element: <Sitemap/>,
    },
    {
        "path": '*',
        element: <NotFound/>,
    },
]);

export default router;