import { useParams } from 'react-router';

export function CarPage() {
  const routeParams = useParams();
  return (
    <div>
      <h1 className="text-4xl text-red-400">Car Page ID:{routeParams.id}</h1>
    </div>
  );
}
