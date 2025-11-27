import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import {
  Users,
  BookOpen,
  Building2,
  GraduationCap,
  Clock,
  MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

interface Stats {
  students: number;
  professors: number;
  courses: number;
  departments: number;
}

export default function Dashboard() {
  const [stats, setStats] = useState<Stats>({
    students: 0,
    professors: 0,
    courses: 0,
    departments: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch("/api/stats");
        const data = await response.json();
        setStats(data);
      } catch (error) {
        console.error("Error fetching stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const entities = [
    {
      title: "Estudantes",
      path: "/students",
      count: stats.students,
      icon: GraduationCap,
      color: "from-blue-50 to-blue-100",
      accent: "text-blue-600",
    },
    {
      title: "Professores",
      path: "/professors",
      count: stats.professors,
      icon: Users,
      color: "from-green-50 to-green-100",
      accent: "text-green-600",
    },
    {
      title: "Cursos",
      path: "/courses",
      count: stats.courses,
      icon: BookOpen,
      color: "from-purple-50 to-purple-100",
      accent: "text-purple-600",
    },
    {
      title: "Departamentos",
      path: "/departments",
      count: stats.departments,
      icon: Building2,
      color: "from-amber-50 to-amber-100",
      accent: "text-amber-600",
    },
    {
      title: "Turnos",
      path: "/shifts",
      count: 3,
      icon: Clock,
      color: "from-red-50 to-red-100",
      accent: "text-red-600",
    },
    {
      title: "Unidades",
      path: "/units",
      count: 5,
      icon: MapPin,
      color: "from-indigo-50 to-indigo-100",
      accent: "text-indigo-600",
    },
  ];

  const recentActivities = [
    {
      type: "student_added",
      description: "Novo estudante adicionado",
      details: "João Silva - Engenharia de Software",
      time: "2 horas atrás",
    },
    {
      type: "course_updated",
      description: "Curso atualizado",
      details: "Introdução à Programação",
      time: "5 horas atrás",
    },
    {
      type: "professor_assigned",
      description: "Professor atribuído a disciplina",
      details: "Prof. Maria Santos - Cálculo I",
      time: "1 dia atrás",
    },
  ];

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Visão geral da sua instituição universitária
          </p>
        </div>

        {/* Entity Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {entities.map((entity) => {
            const Icon = entity.icon;
            return (
              <Link to={entity.path} key={entity.title}>
                <div
                  className={`bg-gradient-to-br ${entity.color} rounded-lg p-6 border border-gray-200 hover:shadow-lg transition-shadow cursor-pointer h-full`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <Icon className={`w-8 h-8 ${entity.accent}`} />
                    <span className="text-xs font-semibold text-gray-600 bg-white px-2 py-1 rounded">
                      Ver tudo
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {entity.title}
                  </h3>
                  <p className={`text-3xl font-bold ${entity.accent}`}>
                    {loading ? "..." : entity.count}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <div className="lg:col-span-1 bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Ações Rápidas
            </h2>
            <div className="space-y-3">
              <Link to="/students">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  size="sm"
                >
                  + Novo Estudante
                </Button>
              </Link>
              <Link to="/professors">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  size="sm"
                >
                  + Novo Professor
                </Button>
              </Link>
              <Link to="/courses">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  size="sm"
                >
                  + Novo Curso
                </Button>
              </Link>
              <Link to="/departments">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  size="sm"
                >
                  + Novo Departamento
                </Button>
              </Link>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Atividades Recentes
            </h2>
            <div className="space-y-4">
              {recentActivities.map((activity, idx) => (
                <div
                  key={idx}
                  className="border-b border-gray-200 pb-4 last:border-0"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-gray-900">
                        {activity.description}
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        {activity.details}
                      </p>
                    </div>
                    <span className="text-xs text-gray-500 whitespace-nowrap ml-4">
                      {activity.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
