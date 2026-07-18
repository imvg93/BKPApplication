import { Link } from 'react-router-dom';
import { Button } from '../components/common/Button';

export default function NotFoundView() {
  return (
    <div className="flex flex-col items-center justify-center py-28 px-6">
      <h1 className="text-5xl font-display font-semibold mb-3">404</h1>
      <p className="text-lg text-taupe-600 mb-8">Page not found</p>
      <Link to="/">
        <Button>Return home</Button>
      </Link>
    </div>
  );
}
