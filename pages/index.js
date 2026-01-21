import React, { useState } from "react";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";
import { Search } from "lucide-react";

import Layout from "src/components/Layout";
import SectionList from "src/components/SectionList";
import Button from "src/components/Button";
import Input from "src/components/Input";

import { interests } from "src/data/interests";
import Footer from "src/components/Footer";

export default function Home() {
  const router = useRouter();
  const { isAuthenticated, profile } = useSelector((state) => state.auth);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/courses/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const renderSections = () => {
    if (!isAuthenticated) {
      return interests.map((interest, i) => (
        <SectionList interest={interest} key={i} />
      ));
    }

    if (isAuthenticated && profile.interests.length) {
      return profile.interests.map((interest, i) => (
        <SectionList interest={interest} key={i} />
      ));
    }
  };

  return (
    <>
      <Layout>
        <section className="relative min-h-[600px] flex items-center justify-center px-4 py-20 bg-gradient-to-b from-blue-50 via-blue-25 to-white">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Titre Principal */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
              Empower your future with the courses designed to{" "}
              <span className="relative inline-block text-purple-600">
                fit your choice.
                {/* Soulignement stylisé (coup de pinceau) */}
                <svg
                  className="absolute -bottom-2 left-0 w-full h-3"
                  viewBox="0 0 200 10"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0,7 Q50,3 100,5 T200,7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            {/* Sous-titre */}
            <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We bring together world-class instructors, interactive content,
              and a supportive community to help you achieve your personal and
              professional goals.
            </p>

            {/* Barre de Recherche */}
            <div className="max-w-2xl mx-auto pt-6">
              <form onSubmit={handleSearch} className="relative">
                <div className="flex items-center gap-2 bg-white border border-gray-300 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
                  {/* Icône de recherche */}
                  <div className="pl-4 pr-2">
                    <Search className="w-5 h-5 text-gray-400" />
                  </div>

                  {/* Champ de saisie */}
                  <Input
                    type="text"
                    placeholder="Search for courses"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 border-0 focus-visible:ring-0 focus-visible:ring-offset-0 bg-transparent text-gray-800 placeholder:text-gray-400 py-3"
                  />

                  {/* Bouton de recherche */}
                  <Button
                    type="submit"
                    className="m-1 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium transition-colors duration-200"
                  >
                    Search
                  </Button>
                </div>
              </form>
            </div>

            {/* Optionnel : Stats ou badges */}
            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto pt-8 text-center">
              <div>
                <p className="text-3xl font-bold text-blue-600">10K+</p>
                <p className="text-sm text-gray-600">Active Students</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-blue-600">500+</p>
                <p className="text-sm text-gray-600">Expert Instructors</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-blue-600">1K+</p>
                <p className="text-sm text-gray-600">Online Courses</p>
              </div>
            </div>
          </div>
        </section>
        <div className="px-10 xl:px-0 my-10">{renderSections()}</div>
      </Layout>
      <Footer />
    </>
  );
}
