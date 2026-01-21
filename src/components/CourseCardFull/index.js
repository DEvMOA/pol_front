import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, Users, Star, Heart, ShoppingCart } from "lucide-react";
import Badge from "../Badge";
import Card from "../Card";

export default function CourseCardFull({
  course,
  onAddToCart,
  onAddToWishlist,
  showActions = true,
  isInCart = false,
  isInWishlist = false,
}) {
  return (
    <Card hover>
      <div className="relative h-48 w-full">
        {course.image ? (
          <Image
            src={course.image}
            alt={course.title}
            layout="fill"
            objectFit="cover"
            className="rounded-t-lg"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-purple-400 to-blue-500 flex items-center justify-center">
            <span className="text-white text-4xl font-bold">
              {course.title?.charAt(0) || "C"}
            </span>
          </div>
        )}
        {course.category && (
          <div className="absolute top-3 left-3">
            <Badge variant="primary">{course.category}</Badge>
          </div>
        )}
      </div>

      <Card.Body>
        <Link href={`/course/${course.slug || course._id}`}>
          <a>
            <h3 className="text-xl font-bold text-gray-800 hover:text-purple-600 transition-colors mb-2 line-clamp-2">
              {course.title}
            </h3>
          </a>
        </Link>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {course.description || "No description available"}
        </p>

        {course.instructor && (
          <p className="text-sm text-gray-500 mb-3">
            Par <span className="font-medium">{course.instructor.name}</span>
          </p>
        )}

        <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
          {course.duration && (
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{course.duration}</span>
            </div>
          )}
          {course.studentsCount !== undefined && (
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span>{course.studentsCount} students</span>
            </div>
          )}
          {course.rating && (
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span>{course.rating}</span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div>
            {course.price === 0 ? (
              <span className="text-2xl font-bold text-green-600">Gratuit</span>
            ) : (
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-purple-600">
                  ${course.price}
                </span>
                {course.originalPrice &&
                  course.originalPrice > course.price && (
                    <span className="text-sm text-gray-400 line-through">
                      ${course.originalPrice}
                    </span>
                  )}
              </div>
            )}
          </div>

          {showActions && (
            <div className="flex gap-2">
              {onAddToWishlist && (
                <button
                  onClick={() => onAddToWishlist(course._id)}
                  className={`p-2 rounded-full border ${
                    isInWishlist
                      ? "bg-red-50 border-red-300 text-red-600"
                      : "border-gray-300 text-gray-600 hover:border-red-300 hover:text-red-600"
                  } transition-colors`}
                  title={
                    isInWishlist ? "Dans la wishlist" : "Ajouter à la wishlist"
                  }
                >
                  <Heart
                    className={`w-5 h-5 ${isInWishlist ? "fill-current" : ""}`}
                  />
                </button>
              )}
              {onAddToCart && (
                <button
                  onClick={() => onAddToCart(course._id)}
                  className={`p-2 rounded-full border ${
                    isInCart
                      ? "bg-purple-50 border-purple-300 text-purple-600"
                      : "border-gray-300 text-gray-600 hover:border-purple-300 hover:text-purple-600"
                  } transition-colors`}
                  title={isInCart ? "Dans le panier" : "Ajouter au panier"}
                >
                  <ShoppingCart className="w-5 h-5" />
                </button>
              )}
            </div>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}
