import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Layout from "src/components/Layout";
import Footer from "src/components/Footer";
import LoadingSpinner from "src/components/LoadingSpinner";
import Alert from "src/components/Alert";
import Card from "src/components/Card";
import Button from "src/components/Button";
import Badge from "src/components/Badge";
import CourseCardFull from "src/components/CourseCardFull";
import { useAuth } from "src/hooks/useAuth";
import { courseAPI, instructorAPI, cartAPI, wishlistAPI } from "src/utils/api";
import {
  isStudent,
  isInstructor,
  isAdmin,
  canRequestInstructor,
  isPendingInstructor,
  canCreateCourse,
} from "src/utils/auth";
import {
  BookOpen,
  GraduationCap,
  ShoppingCart,
  Heart,
  TrendingUp,
  Award,
  Users,
} from "lucide-react";

export default function Dashboard() {
  const router = useRouter();
  const { user, loading: authLoading, refreshUser } = useAuth();
  const [courses, setCourses] = useState([]);
  const [myCourses, setMyCourses] = useState([]);
  const [instructorCourses, setInstructorCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState(null);
  const [stats, setStats] = useState({
    enrolledCourses: 0,
    completedCourses: 0,
    cartItems: 0,
    wishlistItems: 0,
  });

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [authLoading, user, router]);

  useEffect(() => {
    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      // Fetch available courses
      const coursesRes = await courseAPI.getAllCourses();
      setCourses(coursesRes.data);

      // Fetch enrolled courses for students
      if (isStudent(user)) {
        const myCoursesRes = await courseAPI.getMyCourses();
        setMyCourses(myCoursesRes.data);
      }

      // Fetch instructor courses
      if (isInstructor(user) && canCreateCourse(user)) {
        const instructorCoursesRes = await instructorAPI.getTaughtCourses();
        setInstructorCourses(instructorCoursesRes.data);
      }

      // Update stats
      setStats({
        enrolledCourses: user.enrolledCourses?.length || 0,
        completedCourses: user.completedCourses?.length || 0,
        cartItems: user.cart?.length || 0,
        wishlistItems: user.wishlist?.length || 0,
      });
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      setAlert({
        type: "error",
        message:
          error.response?.data?.message || "Failed to load dashboard data",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRequestInstructor = async () => {
    try {
      await instructorAPI.requestInstructor();
      setAlert({
        type: "success",
        message:
          "Demande d'instructeur envoyée avec succès! En attente d'approbation.",
      });
      await refreshUser();
    } catch (error) {
      setAlert({
        type: "error",
        message:
          error.response?.data?.message || "Failed to send instructor request",
      });
    }
  };

  const handleAddToCart = async (courseId) => {
    try {
      await cartAPI.addToCart(courseId);
      setAlert({ type: "success", message: "Cours ajouté au panier" });
      await refreshUser();
    } catch (error) {
      setAlert({
        type: "error",
        message: error.response?.data?.message || "Failed to add to cart",
      });
    }
  };

  const handleAddToWishlist = async (courseId) => {
    try {
      await wishlistAPI.addToWishlist(courseId);
      setAlert({ type: "success", message: "Cours ajouté à la wishlist" });
      await refreshUser();
    } catch (error) {
      setAlert({
        type: "error",
        message: error.response?.data?.message || "Failed to add to wishlist",
      });
    }
  };

  if (authLoading || loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <LoadingSpinner size="lg" text="Chargement du dashboard..." />
        </div>
        <Footer />
      </Layout>
    );
  }

  if (!user) return null;

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Bienvenue, {user.name}!
            </h1>
            <div className="flex items-center gap-2">
              <Badge variant="primary">
                {Array.isArray(user.role) ? user.role.join(", ") : user.role || "Student"}
              </Badge>
              {isInstructor(user) && (
                <Badge variant="purple">
                  Instructeur: {user.instructorStatus || "N/A"}
                </Badge>
              )}
            </div>
          </div>

          {alert && (
            <Alert
              type={alert.type}
              message={alert.message}
              onClose={() => setAlert(null)}
            />
          )}

          {/* Instructor Status Messages */}
          {isPendingInstructor(user) && (
            <Alert
              type="warning"
              message="Votre demande d'instructeur est en attente d'approbation par un administrateur."
            />
          )}

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <Card.Body className="flex items-center gap-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Cours inscrits</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {stats.enrolledCourses}
                  </p>
                </div>
              </Card.Body>
            </Card>

            <Card>
              <Card.Body className="flex items-center gap-4">
                <div className="p-3 bg-green-100 rounded-lg">
                  <Award className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Cours complétés</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {stats.completedCourses}
                  </p>
                </div>
              </Card.Body>
            </Card>

            <Card>
              <Card.Body className="flex items-center gap-4">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <ShoppingCart className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Panier</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {stats.cartItems}
                  </p>
                </div>
              </Card.Body>
            </Card>

            <Card>
              <Card.Body className="flex items-center gap-4">
                <div className="p-3 bg-red-100 rounded-lg">
                  <Heart className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Wishlist</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {stats.wishlistItems}
                  </p>
                </div>
              </Card.Body>
            </Card>
          </div>

          {/* Instructor Actions */}
          {!isInstructor(user) && canRequestInstructor(user) && (
            <Card className="mb-8">
              <Card.Body>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-purple-100 rounded-lg">
                      <GraduationCap className="w-8 h-8 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">
                        Devenez Instructeur
                      </h3>
                      <p className="text-gray-600">
                        Partagez votre expertise et créez vos propres cours
                      </p>
                    </div>
                  </div>
                  <Button onClick={handleRequestInstructor}>
                    Faire une demande
                  </Button>
                </div>
              </Card.Body>
            </Card>
          )}

          {/* Instructor Section */}
          {isInstructor(user) && (
            <Card className="mb-8">
              <Card.Header>
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">
                    Mes Cours (Instructeur)
                  </h2>
                  {canCreateCourse(user) && (
                    <Button
                      onClick={() =>
                        router.push("/instructor/courses/manage/new")
                      }
                    >
                      Créer un nouveau cours
                    </Button>
                  )}
                </div>
              </Card.Header>
              <Card.Body>
                {!canCreateCourse(user) ? (
                  <Alert
                    type="info"
                    message="Vous devez être approuvé en tant qu'instructeur pour créer des cours."
                  />
                ) : instructorCourses.length === 0 ? (
                  <div className="text-center py-8">
                    <GraduationCap className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">
                      Vous n'avez pas encore créé de cours
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {instructorCourses.map((course) => (
                      <CourseCardFull
                        key={course._id}
                        course={course}
                        showActions={false}
                      />
                    ))}
                  </div>
                )}
              </Card.Body>
            </Card>
          )}

          {/* My Learning */}
          {myCourses.length > 0 && (
            <Card className="mb-8">
              <Card.Header>
                <h2 className="text-2xl font-bold text-gray-900">Mes Cours</h2>
              </Card.Header>
              <Card.Body>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {myCourses.map((course) => (
                    <CourseCardFull
                      key={course._id}
                      course={course}
                      showActions={false}
                    />
                  ))}
                </div>
              </Card.Body>
            </Card>
          )}

          {/* Available Courses */}
          <Card>
            <Card.Header>
              <h2 className="text-2xl font-bold text-gray-900">
                Cours Disponibles
              </h2>
            </Card.Header>
            <Card.Body>
              {courses.length === 0 ? (
                <div className="text-center py-8">
                  <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">
                    Aucun cours disponible pour le moment
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {courses.map((course) => (
                    <CourseCardFull
                      key={course._id}
                      course={course}
                      onAddToCart={handleAddToCart}
                      onAddToWishlist={handleAddToWishlist}
                      isInCart={user.cart?.includes(course._id)}
                      isInWishlist={user.wishlist?.includes(course._id)}
                    />
                  ))}
                </div>
              )}
            </Card.Body>
          </Card>
        </div>
      </div>
      <Footer />
    </Layout>
  );
}
