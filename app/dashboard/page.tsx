"use client";

import Link from "next/link";
import {
  FiBookOpen,
  FiFileText,
  FiHelpCircle,
  FiCalendar,
} from "react-icons/fi";


export default function DashboardPage() {


  const features = [
    {
      title: "AI Tutor",
      description:
        "Ask questions and get instant AI-powered explanations.",
      icon: <FiBookOpen size={35}/>,
      link: "/dashboard/ai-tutor",
    },

    {
      title: "PDF Explainer",
      description:
        "Upload your study PDFs and get simple explanations.",
      icon: <FiFileText size={35}/>,
      link: "/dashboard/pdf-explainer",
    },

    {
      title: "Quiz Generator",
      description:
        "Generate practice quizzes from any topic.",
      icon: <FiHelpCircle size={35}/>,
      link: "/dashboard/quiz-generator",
    },

    {
      title: "Study Planner",
      description:
        "Create personalized study schedules.",
      icon: <FiCalendar size={35}/>,
      link: "/dashboard/study-planner",
    },
  ];



  return (

    <div className="min-h-screen bg-gray-50 p-8">


      <div className="max-w-7xl mx-auto">


        <h1 className="text-4xl font-bold text-gray-900">
          🎓 Student Hub
        </h1>


        <p className="mt-2 text-gray-600">
          Your AI-powered learning assistant
        </p>



        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">


          {
            features.map((item)=>(
              
              <Link
                href={item.link}
                key={item.title}
                className="
                bg-white
                rounded-2xl
                shadow-sm
                border
                p-6
                hover:shadow-xl
                hover:-translate-y-1
                transition
                "
              >

                <div className="text-blue-600 mb-5">
                  {item.icon}
                </div>


                <h2 className="text-xl font-bold">
                  {item.title}
                </h2>


                <p className="text-gray-500 mt-3 text-sm">
                  {item.description}
                </p>


              </Link>

            ))
          }


        </div>


      </div>


    </div>

  );
}