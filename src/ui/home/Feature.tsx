import { ReactElement } from "react";

interface FeaturePropsType {
  icon: ReactElement;
  title: string;
  content: string;
}

export default function Feature({ icon, title, content }: FeaturePropsType) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg transition-shadow hover:shadow-xl">
      <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-3 text-gray-800">{title}</h3>
      <p className="text-gray-600">{content}</p>
    </div>
  );
}
