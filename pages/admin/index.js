import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Layout from "src/components/Layout";
import Footer from "src/components/Footer";
import LoadingSpinner from "src/components/LoadingSpinner";
import Alert from "src/components/Alert";
import Card from "src/components/Card";
import Button from "src/components/Button";
import Badge from "src/components/Badge";
import Modal from "src/components/Modal";
import { useAuth } from "src/hooks/useAuth";
import { userAPI, instructorAPI } from "src/utils/api";
import { isAdmin, ROLES } from "src/utils/auth";
import {
  Users,
  UserCheck,
  UserX,
  Shield,
  CheckCircle,
  XCircle,
  AlertCircle,
  Trash2,
} from "lucide-react";

export default function AdminPanel() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [users, setUsers] = useState([]);
  const [pendingRequests, setPendingRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalAction, setModalAction] = useState(null);

  useEffect(() => {
    if (!authLoading && (!user || !isAdmin(user))) {
      router.push("/dashboard");
    }
  }, [authLoading, user, router]);

  useEffect(() => {
    if (user && isAdmin(user)) {
      fetchAdminData();
    }
  }, [user]);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      const [usersRes, requestsRes] = await Promise.all([
        userAPI.getAllUsers(),
        instructorAPI.getPendingRequests(),
      ]);
      setUsers(usersRes.data);
      setPendingRequests(requestsRes.data);
    } catch (error) {
      console.error("Error fetching admin data:", error);
      setAlert({
        type: "error",
        message: error.response?.data?.message || "Failed to load admin data",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleApproveInstructor = async (userId) => {
    try {
      await instructorAPI.approveRequest(userId);
      setAlert({
        type: "success",
        message: "Demande d'instructeur approuvée avec succès",
      });
      await fetchAdminData();
    } catch (error) {
      setAlert({
        type: "error",
        message:
          error.response?.data?.message || "Failed to approve instructor",
      });
    }
  };

  const handleRejectInstructor = async (userId) => {
    try {
      await instructorAPI.rejectRequest(userId);
      setAlert({
        type: "success",
        message: "Demande d'instructeur rejetée",
      });
      await fetchAdminData();
    } catch (error) {
      setAlert({
        type: "error",
        message: error.response?.data?.message || "Failed to reject instructor",
      });
    }
  };

  const handlePromoteToAdmin = async (userId) => {
    try {
      await userAPI.updateUserRole(userId, [
        ...users.find((u) => u._id === userId).role,
        ROLES.ADMIN,
      ]);
      setAlert({
        type: "success",
        message: "Utilisateur promu en Admin",
      });
      await fetchAdminData();
      setShowModal(false);
    } catch (error) {
      setAlert({
        type: "error",
        message: error.response?.data?.message || "Failed to promote user",
      });
    }
  };

  const handleDemoteAdmin = async (userId) => {
    try {
      const currentRoles = users.find((u) => u._id === userId).role;
      const newRoles = currentRoles.filter((r) => r !== ROLES.ADMIN);
      await userAPI.updateUserRole(userId, newRoles);
      setAlert({
        type: "success",
        message: "Admin rétrogradé",
      });
      await fetchAdminData();
      setShowModal(false);
    } catch (error) {
      setAlert({
        type: "error",
        message: error.response?.data?.message || "Failed to demote admin",
      });
    }
  };

  const handleDeleteUser = async (userId) => {
    try {
      await userAPI.deleteUser(userId);
      setAlert({
        type: "success",
        message: "Utilisateur supprimé",
      });
      await fetchAdminData();
      setShowModal(false);
    } catch (error) {
      setAlert({
        type: "error",
        message: error.response?.data?.message || "Failed to delete user",
      });
    }
  };

  const openModal = (user, action) => {
    setSelectedUser(user);
    setModalAction(action);
    setShowModal(true);
  };

  const confirmAction = () => {
    if (!selectedUser || !modalAction) return;

    switch (modalAction) {
      case "promote":
        handlePromoteToAdmin(selectedUser._id);
        break;
      case "demote":
        handleDemoteAdmin(selectedUser._id);
        break;
      case "delete":
        handleDeleteUser(selectedUser._id);
        break;
      default:
        break;
    }
  };

  if (authLoading || loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <LoadingSpinner size="lg" text="Chargement du panel admin..." />
        </div>
        <Footer />
      </Layout>
    );
  }

  if (!user || !isAdmin(user)) return null;

  const stats = {
    totalUsers: users.length,
    students: users.filter((u) => u.role.includes(ROLES.STUDENT)).length,
    instructors: users.filter((u) => u.role.includes(ROLES.INSTRUCTOR)).length,
    admins: users.filter((u) => u.role.includes(ROLES.ADMIN)).length,
    pendingRequests: pendingRequests.length,
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Admin Panel
            </h1>
            <p className="text-gray-600">
              Gérer les utilisateurs et les demandes
            </p>
          </div>

          {alert && (
            <Alert
              type={alert.type}
              message={alert.message}
              onClose={() => setAlert(null)}
            />
          )}

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
            <Card>
              <Card.Body className="flex items-center gap-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Users</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {stats.totalUsers}
                  </p>
                </div>
              </Card.Body>
            </Card>

            <Card>
              <Card.Body className="flex items-center gap-4">
                <div className="p-3 bg-green-100 rounded-lg">
                  <UserCheck className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Students</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {stats.students}
                  </p>
                </div>
              </Card.Body>
            </Card>

            <Card>
              <Card.Body className="flex items-center gap-4">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <UserCheck className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Instructors</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {stats.instructors}
                  </p>
                </div>
              </Card.Body>
            </Card>

            <Card>
              <Card.Body className="flex items-center gap-4">
                <div className="p-3 bg-red-100 rounded-lg">
                  <Shield className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Admins</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {stats.admins}
                  </p>
                </div>
              </Card.Body>
            </Card>

            <Card>
              <Card.Body className="flex items-center gap-4">
                <div className="p-3 bg-yellow-100 rounded-lg">
                  <AlertCircle className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">En attente</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {stats.pendingRequests}
                  </p>
                </div>
              </Card.Body>
            </Card>
          </div>

          {/* Pending Instructor Requests */}
          {pendingRequests.length > 0 && (
            <Card className="mb-8">
              <Card.Header>
                <h2 className="text-2xl font-bold text-gray-900">
                  Demandes d'Instructeur en Attente
                </h2>
              </Card.Header>
              <Card.Body>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Nom
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Email
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Date de demande
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {pendingRequests.map((request) => (
                        <tr key={request._id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">
                              {request.name}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-500">
                              {request.email}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-500">
                              {new Date(
                                request.instructorRequestDate,
                              ).toLocaleDateString()}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex gap-2">
                              <button
                                onClick={() =>
                                  handleApproveInstructor(request._id)
                                }
                                className="text-green-600 hover:text-green-900 flex items-center gap-1"
                              >
                                <CheckCircle className="w-5 h-5" />
                                Approuver
                              </button>
                              <button
                                onClick={() =>
                                  handleRejectInstructor(request._id)
                                }
                                className="text-red-600 hover:text-red-900 flex items-center gap-1"
                              >
                                <XCircle className="w-5 h-5" />
                                Rejeter
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card.Body>
            </Card>
          )}

          {/* All Users */}
          <Card>
            <Card.Header>
              <h2 className="text-2xl font-bold text-gray-900">
                Tous les Utilisateurs
              </h2>
            </Card.Header>
            <Card.Body>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Nom
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Email
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Rôles
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Statut Instructeur
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {users.map((u) => (
                      <tr key={u._id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">
                            {u.name}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-500">{u.email}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex gap-1">
                            {u.role.map((role) => (
                              <Badge
                                key={role}
                                variant={
                                  role === ROLES.ADMIN
                                    ? "danger"
                                    : role === ROLES.INSTRUCTOR
                                      ? "purple"
                                      : "primary"
                                }
                              >
                                {role}
                              </Badge>
                            ))}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {u.instructorStatus && (
                            <Badge
                              variant={
                                u.instructorStatus === "approved"
                                  ? "success"
                                  : u.instructorStatus === "pending"
                                    ? "warning"
                                    : "danger"
                              }
                            >
                              {u.instructorStatus}
                            </Badge>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex gap-2">
                            {!u.role.includes(ROLES.ADMIN) &&
                              u._id !== user._id && (
                                <button
                                  onClick={() => openModal(u, "promote")}
                                  className="text-purple-600 hover:text-purple-900"
                                  title="Promouvoir en Admin"
                                >
                                  <Shield className="w-5 h-5" />
                                </button>
                              )}
                            {u.role.includes(ROLES.ADMIN) &&
                              u._id !== user._id && (
                                <button
                                  onClick={() => openModal(u, "demote")}
                                  className="text-orange-600 hover:text-orange-900"
                                  title="Rétrograder Admin"
                                >
                                  <UserX className="w-5 h-5" />
                                </button>
                              )}
                            {u._id !== user._id && (
                              <button
                                onClick={() => openModal(u, "delete")}
                                className="text-red-600 hover:text-red-900"
                                title="Supprimer"
                              >
                                <Trash2 className="w-5 h-5" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card.Body>
          </Card>
        </div>
      </div>

      {/* Confirmation Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Confirmation"
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <p className="text-gray-700">
            {modalAction === "promote" &&
              `Êtes-vous sûr de vouloir promouvoir ${selectedUser?.name} en Admin?`}
            {modalAction === "demote" &&
              `Êtes-vous sûr de vouloir rétrograder ${selectedUser?.name}?`}
            {modalAction === "delete" &&
              `Êtes-vous sûr de vouloir supprimer ${selectedUser?.name}? Cette action est irréversible.`}
          </p>
          <div className="flex gap-3 justify-end">
            <Button variant="outlined" onClick={() => setShowModal(false)}>
              Annuler
            </Button>
            <Button
              onClick={confirmAction}
              className={
                modalAction === "delete"
                  ? "bg-red-600 hover:bg-red-700"
                  : "bg-purple-600 hover:bg-purple-700"
              }
            >
              Confirmer
            </Button>
          </div>
        </div>
      </Modal>

      <Footer />
    </Layout>
  );
}
