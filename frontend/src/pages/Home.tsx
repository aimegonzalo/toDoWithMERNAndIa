import type { User } from "../types/auth";

type HomeProps = {
  user: User | null;
  error: string;
};

export default function Home({ user, error }: HomeProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div>
        {error && <p className="text-red-500 mb-4 text-sm">{error}</p>}
        {user ? <div>
          <h2>{user.username}</h2>
          <h2>{user.email}</h2>
        </div> : <div>
          
          </div>}
      </div>
    </div>
  );
}
