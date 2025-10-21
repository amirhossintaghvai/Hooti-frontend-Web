"use client";

import { useState, useEffect } from "react";
import Navbar from "@/layouts/Navbar/Navbar";
import Footer from "@/layouts/Footer";
import BlogHeader from "@/ui/blog/BlogHeader";
import SearchBox from "@/ui/blog/SearchBox";
import Categories from "@/ui/blog/Categories";
import BlogLoader from "@/ui/blog/BlogLoader";
import BlogNotFound from "@/ui/blog/BlogNotFound";
import Blogs from "@/ui/blog/Blogs";

interface BlogPost {
  id: number;
  title: string;
  description: string;
  image: string;
  date: string;
  readTime: string;
  category: string;
  author: string;
  authorImage: string;
}

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("همه مقالات");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  // Intialize blogs
  useEffect(function () {
    async function fetchData() {
      setIsLoading(true);
      try {
        const res = await fetch(`http://localhost:3000/api/blog?page=1`);
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setPosts(data.posts);
        setFilteredPosts(data.posts);
        setHasMore(data.hasMore);
      } catch (error) {
        console.error("Error fetching posts:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, []);

  // Filter blogs by category
  const handleCategoryFilter = async (category: string) => {
    setSelectedCategory(category);
    const res = await fetch(
      `http://localhost:3000/api/blog?page=${currentPage}&category=${category}`
    );
    const data = await res.json();
    setHasMore(data.hasMore);

    if (category === "همه مقالات") {
      setFilteredPosts(posts);
    } else {
      const filtered = posts.filter((post) => post.category === category);
      setFilteredPosts(filtered);
    }
  };

  // Search in blogs
  const handleSearch = (query: string) => {
    setSearchQuery(query);

    if (query.trim() === "") {
      if (selectedCategory === "همه مقالات") {
        setFilteredPosts(posts);
      } else {
        const filtered = posts.filter(
          (post) => post.category === selectedCategory
        );
        setFilteredPosts(filtered);
      }
    } else {
      // Search in title, description, category, author
      const searchResults = posts.filter(
        (post) =>
          post.title.toLowerCase().includes(query.toLowerCase()) ||
          post.description.toLowerCase().includes(query.toLowerCase()) ||
          post.category.toLowerCase().includes(query.toLowerCase()) ||
          post.author.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredPosts(searchResults);
    }
  };

  // Load more blogs
  const loadMorePosts = async () => {
    if (isLoading) return;

    setIsLoading(true);

    try {
      const nextPage = currentPage + 1;
      const res = await fetch(
        `http://localhost:3000/api/blog?page=${nextPage}&category=${selectedCategory}`
      );

      if (!res.ok) throw new Error("Failed to fetch more posts");

      const data = await res.json();

      if (data.posts && data.posts.length > 0) {
        const newPosts = [...posts, ...data.posts];
        setPosts(newPosts);

        // Update filtered list
        if (selectedCategory === "همه مقالات") {
          setFilteredPosts(newPosts);
        } else {
          const filtered = newPosts.filter(
            (post) => post.category === selectedCategory
          );
          setFilteredPosts(filtered);
        }

        setCurrentPage(nextPage);
        setHasMore(data.hasMore);
      } else {
        setHasMore(false);
      }
    } catch (error) {
      console.error("Error loading more posts:", error);
      setHasMore(false);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <BlogHeader />

      <SearchBox
        handleSearch={handleSearch}
        searchQuery={searchQuery}
      />

      <Categories
        handleCategoryFilter={handleCategoryFilter}
        selectedCategory={selectedCategory}
      />

      {/* Main content */}
      <div className="container mx-auto px-4 py-12">
        {isLoading && posts.length === 0 ? (
          <BlogLoader />
        ) : filteredPosts.length === 0 ? (
          <BlogNotFound />
        ) : (
          <Blogs
            filteredPosts={filteredPosts}
            hasMore={hasMore}
            isLoading={isLoading}
            loadMorePosts={loadMorePosts}
          />
        )}
      </div>

      <Footer />
    </div>
  );
}
