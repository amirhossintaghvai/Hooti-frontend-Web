import Link from "next/link";

export default function LoginLinks() {
  return (
    <div className="flex gap-2 px-4">
      <Link
        href="/login"
        className="bg-accent text-white px-4 py-2 rounded-lg font-semibold hover:bg-accent/80 transition-colors"
      >
        ورود
      </Link>
      <Link
        href="/register"
        className="border border-accent text-accent px-4 py-2 rounded-lg font-semibold hover:bg-indigo-50 transition-colors"
      >
        ثبت نام
      </Link>
    </div>
  );
}
