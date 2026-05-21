import React, { useState } from 'react';
import { 
  Menu, X, ChevronDown, Map as MapIcon, Newspaper, GraduationCap, 
  Users, CalendarCheck, ShieldCheck, ArrowRight, MapPin, 
  MonitorPlay, BookOpen, Settings, Edit, Trash2, Plus, 
  ChevronLeft, FileText, CheckCircle, Clock, Camera, QrCode, LogOut, Search
} from 'lucide-react';

const initialNews = [
  {
    id: 1,
    category: 'Investigación',
    title: 'Nuevo laboratorio de Inteligencia Artificial',
    date: '20 Mayo, 2026',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=600',
    description: 'La UAO inaugura un espacio de última tecnología para el desarrollo de proyectos innovadores.'
  },
  {
    id: 2,
    category: 'Vida Universitaria',
    title: 'Semana de la Innovación Sostenible',
    date: '18 Mayo, 2026',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=600',
    description: 'Estudiantes y docentes presentan soluciones para los retos ambientales de la región.'
  }
];

const mockCourses = [
  { id: 101, name: 'Sistemas Distribuidos', code: 'ISIS-412', progress: 75, students: 24, nextClass: 'Hoy, 10:00 AM' },
  { id: 102, name: 'Ingeniería de Software III', code: 'ISIS-420', progress: 40, students: 30, nextClass: 'Mañana, 2:00 PM' },
  { id: 103, name: 'Bases de Datos Avanzadas', code: 'ISIS-310', progress: 90, students: 18, nextClass: 'Jueves, 8:00 AM' }
];

const mockActivities = {
  101: [
    { id: 1, title: 'Taller de Docker', status: 'completed', grade: '4.5', due: '15 Mayo' },
    { id: 2, title: 'Proyecto Final - Arquitectura Microservicios', status: 'pending', grade: null, due: '25 Mayo' }
  ],
  102: [
    { id: 3, title: 'Patrones de Diseño', status: 'graded', grade: '3.8', due: '10 Mayo' },
    { id: 4, title: 'Implementación SCRUM', status: 'pending', grade: null, due: '28 Mayo' }
  ],
  103: [
    { id: 5, title: 'Normalización', status: 'completed', grade: '5.0', due: '1 Mayo' },
    { id: 6, title: 'Consultas NoSQL', status: 'pending', grade: null, due: '22 Mayo' }
  ]
};

const mockRoster = [
  { id: 1, name: 'Ana Martínez', code: '2200115', status: 'present' },
  { id: 2, name: 'Carlos Gómez', code: '2190342', status: 'absent' },
  { id: 3, name: 'Laura Rodríguez', code: '2210555', status: 'present' },
  { id: 4, name: 'Daniel Silva', code: '2200889', status: 'pending' },
];

const Home = ({ news, setView }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMapPin, setActiveMapPin] = useState(null);

  const mapLocations = [
    { id: 1, name: 'Edificio Central (A)', x: '30%', y: '40%', desc: 'Rectoría, Registro.' },
    { id: 2, name: 'Biblioteca', x: '60%', y: '30%', desc: 'Salas de estudio.' },
    { id: 3, name: 'Bienestar Universitario', x: '45%', y: '65%', desc: 'Canchas, Gimnasio.' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center cursor-pointer">
              <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold text-xl">UAO</span>
              </div>
              <span className="font-bold text-2xl tracking-tight text-gray-900 hidden sm:block">
                Universidad Autónoma de Occidente
              </span>
            </div>
            <nav className="hidden md:flex space-x-8 items-center">
              <a href="#" className="text-gray-600 hover:text-red-600 font-medium">Programas</a>
              <a href="#" className="text-gray-600 hover:text-red-600 font-medium">Vida UAO</a>
              <div className="relative group">
                <button className="flex items-center text-red-600 font-semibold bg-red-50 px-4 py-2 rounded-full hover:bg-red-100 transition-colors">
                  Accesos Institucionales <ChevronDown className="ml-1 w-4 h-4" />
                </button>
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right">
                  <div className="p-3 space-y-1">
                    <button onClick={() => setView('neocampus-student')} className="w-full text-left flex items-center p-3 hover:bg-gray-50 rounded-lg transition-colors">
                      <GraduationCap className="w-5 h-5 text-blue-600 mr-3" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Portal Estudiantil</p>
                        <p className="text-xs text-gray-500">Notas y servicios</p>
                      </div>
                    </button>
                    <button onClick={() => setView('neocampus-teacher')} className="w-full text-left flex items-center p-3 hover:bg-gray-50 rounded-lg transition-colors">
                      <MonitorPlay className="w-5 h-5 text-purple-600 mr-3" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">NeoCampus Docentes</p>
                        <p className="text-xs text-gray-500">Aulas virtuales</p>
                      </div>
                    </button>
                    <button onClick={() => setView('smartpass-student')} className="w-full text-left flex items-center p-3 hover:bg-gray-50 rounded-lg transition-colors">
                      <CalendarCheck className="w-5 h-5 text-green-600 mr-3" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">SmartPass (Estudiante)</p>
                        <p className="text-xs text-gray-500">Asistencia y Carné</p>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </nav>
          </div>
        </div>
      </header>

      <section className="relative bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=2000" alt="Campus UAO" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/70 to-transparent"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-2xl">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-red-500/20 text-red-300 text-sm font-semibold mb-6 border border-red-500/30">
              <ShieldCheck className="w-4 h-4 mr-2" /> Plataforma Segura e Integrada
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 leading-tight">
              Transformando el <span className="text-red-500">Futuro</span> a través del conocimiento.
            </h1>
            <p className="text-lg text-gray-300 mb-10">Bienvenido a la nueva experiencia digital de la UAO.</p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white relative -mt-10 mx-4 sm:mx-8 max-w-7xl lg:mx-auto rounded-2xl shadow-xl border border-gray-100 z-10">
        <div className="px-6 sm:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div onClick={() => setView('neocampus-student')} className="group p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100/50 border border-blue-100 hover:shadow-lg transition-all cursor-pointer">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"><Users className="text-white w-6 h-6" /></div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">NeoCampus Estudiantes</h3>
              <p className="text-gray-600 text-sm">Gestiona tus notas, descarga recibos y revisa tu horario.</p>
            </div>
            <div onClick={() => setView('neocampus-teacher')} className="group p-6 rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100/50 border border-purple-100 hover:shadow-lg transition-all cursor-pointer">
              <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"><BookOpen className="text-white w-6 h-6" /></div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">NeoCampus Docentes</h3>
              <p className="text-gray-600 text-sm">Accede a tus aulas, material de estudio y calificaciones.</p>
            </div>
            <div onClick={() => setView('smartpass-student')} className="group p-6 rounded-2xl bg-gradient-to-br from-green-50 to-green-100/50 border border-green-100 hover:shadow-lg transition-all cursor-pointer">
              <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"><CalendarCheck className="text-white w-6 h-6" /></div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">SmartPass UAO</h3>
              <p className="text-gray-600 text-sm">Registro de asistencia en tiempo real y carné digital.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <h2 className="text-3xl font-bold text-gray-900 flex items-center"><Newspaper className="mr-3 text-red-600" /> Actualidad UAO</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {news.map((item) => (
              <article key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <span className="text-sm text-gray-400 mb-2 block">{item.date} • {item.category}</span>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const IntranetCMS = ({ news, setNews, setView }) => {
  const [formData, setFormData] = useState({ title: '', category: '', image: '', description: '' });
  const [editingId, setEditingId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      setNews(news.map(n => n.id === editingId ? { ...formData, id: editingId, date: n.date } : n));
      setEditingId(null);
    } else {
      const newArticle = { ...formData, id: Date.now(), date: 'Hoy' };
      setNews([newArticle, ...news]);
    }
    setFormData({ title: '', category: '', image: '', description: '' });
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setFormData({ title: item.title, category: item.category, image: item.image, description: item.description });
  };

  const handleDelete = (id) => setNews(news.filter(n => n.id !== id));

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 flex items-center">
            <Settings className="mr-3 text-gray-600" /> CMS Intranet UAO
          </h1>
          <button onClick={() => setView('home')} className="text-gray-500 hover:text-gray-800">Volver a Web</button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-sm">
            <h2 className="text-xl font-bold mb-6">{editingId ? 'Editar Noticia' : 'Crear Noticia'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Título</label>
                <input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full border p-2 rounded-lg" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Categoría</label>
                <input required value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full border p-2 rounded-lg" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">URL Imagen</label>
                <input required value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} className="w-full border p-2 rounded-lg" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
                <textarea required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full border p-2 rounded-lg h-32" />
              </div>
              <div className="flex gap-2">
                <button type="submit" className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 mr-2"/> {editingId ? 'Actualizar' : 'Publicar'}
                </button>
                {editingId && (
                  <button type="button" onClick={() => { setEditingId(null); setFormData({ title: '', category: '', image: '', description: '' }); }} className="bg-gray-200 text-gray-800 py-2 px-4 rounded-lg">
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm">
            <h2 className="text-xl font-bold mb-6">Noticias Publicadas</h2>
            <div className="space-y-4">
              {news.map(item => (
                <div key={item.id} className="flex border border-gray-100 rounded-xl p-4 items-center justify-between hover:bg-gray-50">
                  <div className="flex items-center space-x-4">
                    <img src={item.image} alt="" className="w-16 h-16 rounded-lg object-cover" />
                    <div>
                      <h4 className="font-bold text-gray-900">{item.title}</h4>
                      <p className="text-sm text-gray-500">{item.date} • {item.category}</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button onClick={() => handleEdit(item)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"><Edit className="w-5 h-5"/></button>
                    <button onClick={() => handleDelete(item.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><Trash2 className="w-5 h-5"/></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const NeoCampusStudent = ({ setView }) => {
  const [selectedCourse, setSelectedCourse] = useState(null);

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans flex flex-col h-screen">
      <header className="bg-white border-b px-6 py-4 flex justify-between items-center shadow-sm z-10">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center mr-3"><BookOpen className="text-white w-5 h-5" /></div>
          <div>
            <h1 className="font-bold text-xl text-gray-900">NeoCampus</h1>
            <p className="text-xs text-blue-600 font-semibold uppercase tracking-wider">Portal Estudiantil</p>
          </div>
        </div>
        <button onClick={() => setView('home')} className="text-gray-500 hover:text-gray-800"><LogOut className="w-5 h-5" /></button>
      </header>

      <div className="flex-1 overflow-auto p-8">
        <div className="max-w-5xl mx-auto">
          {!selectedCourse ? (
            <>
              <h2 className="text-2xl font-bold mb-6">Mis Cursos (Semestre 2026-01)</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockCourses.map(course => (
                  <div key={course.id} onClick={() => setSelectedCourse(course)} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                    <div className="flex justify-between items-start mb-4">
                      <div className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded">{course.code}</div>
                    </div>
                    <h3 className="font-bold text-lg text-gray-900 mb-4">{course.name}</h3>
                    <div className="mb-4">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-gray-500">Progreso General</span>
                        <span className="font-bold">{course.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2"><div className="bg-blue-500 h-2 rounded-full" style={{ width: `${course.progress}%` }}></div></div>
                    </div>
                    <div className="text-sm text-gray-600 flex items-center bg-gray-50 p-2 rounded-lg">
                      <Clock className="w-4 h-4 mr-2 text-gray-400" /> Próxima clase: {course.nextClass}
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div>
              <button onClick={() => setSelectedCourse(null)} className="flex items-center text-gray-500 hover:text-blue-600 mb-6 font-semibold">
                <ChevronLeft className="w-5 h-5 mr-1" /> Volver a cursos
              </button>
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 mb-8">
                <h2 className="text-3xl font-bold mb-2">{selectedCourse.name}</h2>
                <p className="text-blue-600 font-semibold mb-6">{selectedCourse.code}</p>
                
                <h3 className="text-xl font-bold mb-4 flex items-center"><FileText className="mr-2 text-gray-400"/> Actividades</h3>
                <div className="space-y-4">
                  {mockActivities[selectedCourse.id]?.map(act => (
                    <div key={act.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50">
                      <div className="flex items-center">
                        {act.status === 'completed' || act.status === 'graded' ? 
                          <CheckCircle className="w-6 h-6 text-green-500 mr-4" /> : 
                          <Clock className="w-6 h-6 text-orange-500 mr-4" />
                        }
                        <div>
                          <p className="font-bold text-gray-900">{act.title}</p>
                          <p className="text-sm text-gray-500">Vence: {act.due}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        {act.grade ? (
                          <span className="bg-blue-100 text-blue-800 font-bold px-3 py-1 rounded-full text-sm">Nota: {act.grade}</span>
                        ) : (
                          <span className="bg-orange-100 text-orange-800 font-semibold px-3 py-1 rounded-full text-sm">Pendiente</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const NeoCampusTeacher = ({ setView }) => {
  const [selectedCourse, setSelectedCourse] = useState(null);

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col h-screen">
      <header className="bg-indigo-900 text-white px-6 py-4 flex justify-between items-center shadow-md z-10">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-indigo-700 rounded-xl flex items-center justify-center mr-3"><MonitorPlay className="w-5 h-5 text-indigo-100" /></div>
          <div>
            <h1 className="font-bold text-xl">NeoCampus</h1>
            <p className="text-xs text-indigo-300 font-semibold uppercase tracking-wider">Portal Docente</p>
          </div>
        </div>
        <button onClick={() => setView('home')} className="text-indigo-200 hover:text-white"><LogOut className="w-5 h-5" /></button>
      </header>

      <div className="flex-1 overflow-auto p-8">
        <div className="max-w-6xl mx-auto">
          {!selectedCourse ? (
            <>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Mis Aulas Asignadas</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockCourses.map(course => (
                  <div key={course.id} onClick={() => setSelectedCourse(course)} className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-lg transition-all cursor-pointer">
                    <div className="bg-indigo-600 p-4 text-white">
                      <div className="text-indigo-200 text-xs font-bold mb-1">{course.code}</div>
                      <h3 className="font-bold text-lg leading-tight">{course.name}</h3>
                    </div>
                    <div className="p-4 bg-white flex justify-between items-center">
                      <div className="flex items-center text-sm text-gray-600"><Users className="w-4 h-4 mr-1"/> {course.students} Alumnos</div>
                      <span className="text-indigo-600 font-semibold text-sm hover:underline">Gestionar Aula &rarr;</span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div>
              <button onClick={() => setSelectedCourse(null)} className="flex items-center text-gray-500 hover:text-indigo-600 mb-6 font-semibold">
                <ChevronLeft className="w-5 h-5 mr-1" /> Volver a aulas
              </button>
              
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 mb-8 overflow-hidden">
                <div className="bg-indigo-800 p-8 text-white flex justify-between items-end">
                  <div>
                    <h2 className="text-3xl font-bold mb-2">{selectedCourse.name}</h2>
                    <p className="text-indigo-200">{selectedCourse.code} • {selectedCourse.students} Estudiantes matriculados</p>
                  </div>
                  <button className="bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-lg font-semibold flex items-center transition-colors">
                    <Plus className="w-5 h-5 mr-2"/> Crear Actividad
                  </button>
                </div>
                
                <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Lista de Actividades del Profesor */}
                  <div className="lg:col-span-2">
                    <h3 className="text-xl font-bold mb-4 border-b pb-2 flex items-center">Gestión de Actividades</h3>
                    <div className="space-y-3">
                      {mockActivities[selectedCourse.id]?.map(act => (
                        <div key={act.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:border-indigo-200 transition-colors">
                          <div>
                            <p className="font-bold text-gray-900">{act.title}</p>
                            <p className="text-sm text-gray-500">Cierre: {act.due}</p>
                          </div>
                          <div className="flex space-x-2">
                            <button className="p-2 text-gray-400 hover:text-indigo-600 bg-gray-50 rounded-lg" title="Editar"><Edit className="w-4 h-4"/></button>
                            <button className="text-sm bg-indigo-50 text-indigo-700 font-semibold px-4 py-2 rounded-lg hover:bg-indigo-100">Ver Entregas</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Roster / Estudiantes Mini */}
                  <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 h-fit">
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center"><Users className="w-5 h-5 mr-2 text-indigo-600"/> Listado Rápido</h3>
                    <div className="space-y-2">
                      {mockRoster.map(s => (
                        <div key={s.id} className="text-sm p-2 bg-white rounded border border-gray-100 flex justify-between">
                          <span className="font-medium">{s.name}</span>
                          <span className="text-gray-400">{s.code}</span>
                        </div>
                      ))}
                    </div>
                    <button className="w-full mt-4 text-center text-sm text-indigo-600 font-semibold hover:underline">Ver listado completo</button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const SmartPassStudent = ({ setView }) => {
  const [showScanner, setShowScanner] = useState(false);

  return (
    <div className="min-h-screen bg-emerald-50 font-sans flex flex-col items-center py-12 px-4 relative">
      <div className="w-full max-w-md z-10">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center mr-3">
              <CalendarCheck className="text-white w-5 h-5" />
            </div>
            <h1 className="font-bold text-2xl text-gray-900">SmartPass</h1>
          </div>
          <button onClick={() => setView('home')} className="text-gray-500 hover:text-emerald-600"><X className="w-6 h-6" /></button>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-emerald-100 text-center relative mb-6">
          <div className="bg-emerald-600 py-6 px-4">
            <p className="text-emerald-100 text-sm font-semibold uppercase tracking-wider mb-1">Carné Digital Institucional</p>
            <h2 className="text-white text-2xl font-bold">Felipe Gómez</h2>
            <p className="text-emerald-200">ID: 2200115 • Ing. Informática</p>
          </div>
          
          <div className="p-8 flex flex-col items-center">
            <div className="p-4 border-4 border-gray-100 rounded-2xl mb-6 relative bg-white overflow-hidden group cursor-pointer">
              <QrCode className="w-48 h-48 text-gray-800" strokeWidth={1} />
              {/* Animated Scan Line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500 shadow-[0_0_15px_#10b981] animate-[scan_2s_ease-in-out_infinite_alternate]"></div>
            </div>
            
            <p className="text-gray-500 text-sm mb-6 max-w-xs">Acerca este código al escáner del profesor o del salón.</p>
            
            <button onClick={() => setShowScanner(true)} className="w-full bg-gray-900 text-white font-bold py-4 rounded-2xl flex items-center justify-center hover:bg-gray-800 transition-colors shadow-lg mb-6">
              <Camera className="w-5 h-5 mr-2" /> Escanear QR de Clase
            </button>

            <div className="w-full bg-gray-50 rounded-2xl p-4 text-left border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-3 text-sm">Resumen de Asistencia</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600">Sistemas Distribuidos</span>
                  <span className="font-bold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded">100%</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600">Bases de Datos</span>
                  <span className="font-bold text-orange-600 bg-orange-100 px-2 py-0.5 rounded">85%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Scanner Modal (Student View) */}
      {showScanner && (
        <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center p-4">
          <div className="w-full max-w-md flex justify-between items-center mb-8 px-4">
            <h3 className="text-white font-bold text-xl">Escaneando Aula...</h3>
            <button onClick={() => setShowScanner(false)} className="text-white/70 hover:text-white p-2 rounded-full bg-white/10"><X className="w-6 h-6" /></button>
          </div>
          <div className="relative w-full max-w-sm aspect-square border-2 border-white/20 rounded-3xl overflow-hidden flex items-center justify-center bg-gray-900">
            <div className="absolute w-48 h-48 border-2 border-emerald-500 rounded-2xl shadow-[0_0_0_9999px_rgba(0,0,0,0.7)] z-10"></div>
            <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500 shadow-[0_0_15px_#10b981] animate-[scan_2s_ease-in-out_infinite_alternate] z-20"></div>
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            <p className="text-white/80 font-medium text-sm absolute bottom-8 z-30 bg-black/50 px-4 py-2 rounded-full backdrop-blur-md">Apunta al QR del tablero</p>
          </div>
        </div>
      )}

      <style>{`
        @keyframes scan { 0% { top: 0; } 100% { top: 100%; } }
      `}</style>
    </div>
  );
};

const SmartPassTeacher = ({ setView }) => {
  const [roster, setRoster] = useState(mockRoster);
  const [showProjector, setShowProjector] = useState(false);
  const [showScanner, setShowScanner] = useState(false);

  const toggleStatus = (id, newStatus) => {
    setRoster(roster.map(s => s.id === id ? { ...s, status: newStatus } : s));
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans p-4 sm:p-8 relative flex flex-col">
      <div className="max-w-4xl mx-auto w-full z-10 flex-1 flex flex-col">
        <div className="flex justify-between items-center mb-6 bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex-col sm:flex-row gap-4">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center mr-4">
              <CalendarCheck className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-xl sm:text-2xl text-gray-900">Control de Asistencia</h1>
              <p className="text-sm text-emerald-700 font-semibold">Sistemas Distribuidos • Aula 302</p>
            </div>
          </div>
          <div className="flex space-x-2 w-full sm:w-auto">
            <button onClick={() => setShowProjector(true)} className="flex-1 sm:flex-none bg-gray-900 text-white px-4 py-2 rounded-xl font-semibold flex items-center justify-center hover:bg-gray-800 transition-colors">
              <QrCode className="w-5 h-5 mr-2" /> Proyectar
            </button>
            <button onClick={() => setShowScanner(true)} className="flex-1 sm:flex-none bg-emerald-100 text-emerald-800 px-4 py-2 rounded-xl font-semibold flex items-center justify-center hover:bg-emerald-200 transition-colors">
              <Camera className="w-5 h-5 mr-2" /> Escanear
            </button>
            <button onClick={() => setView('home')} className="bg-white border text-gray-500 hover:bg-gray-50 p-2 rounded-xl"><LogOut className="w-5 h-5" /></button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 flex-1 overflow-hidden flex flex-col">
          <div className="bg-gray-50 border-b border-gray-200 p-4 flex justify-between items-center">
            <h3 className="font-bold text-gray-700">Listado de Estudiantes (Manual)</h3>
            <span className="text-xs font-semibold bg-white px-3 py-1 rounded-full border text-gray-500">
              {roster.filter(s => s.status === 'present').length} / {roster.length} Presentes
            </span>
          </div>
          <div className="p-0 flex-1 overflow-auto">
            {roster.map(student => (
              <div key={student.id} className="flex items-center justify-between p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <div className="flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold mr-4 ${
                    student.status === 'present' ? 'bg-emerald-500' : 
                    student.status === 'absent' ? 'bg-red-500' : 'bg-gray-300'
                  }`}>
                    {student.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{student.name}</p>
                    <p className="text-sm text-gray-500">{student.code}</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button onClick={() => toggleStatus(student.id, 'present')} className={`px-4 py-2 rounded-lg font-semibold text-sm transition-colors ${student.status === 'present' ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-emerald-100'}`}>Presente</button>
                  <button onClick={() => toggleStatus(student.id, 'absent')} className={`px-4 py-2 rounded-lg font-semibold text-sm transition-colors ${student.status === 'absent' ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-red-100'}`}>Falta</button>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 bg-gray-50 border-t border-gray-200 flex justify-end">
            <button onClick={() => setView('home')} className="bg-emerald-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-emerald-700 shadow-md">
              Guardar Asistencia
            </button>
          </div>
        </div>
      </div>

      {/* Projection Modal */}
      {showProjector && (
        <div className="fixed inset-0 z-50 bg-gray-900 flex flex-col items-center justify-center p-4">
          <button onClick={() => setShowProjector(false)} className="absolute top-8 right-8 text-white/70 hover:text-white bg-white/10 p-3 rounded-full"><X className="w-8 h-8" /></button>
          <h2 className="text-white font-bold text-5xl mb-2 text-center">Registro de Asistencia</h2>
          <p className="text-white/70 text-2xl mb-12 text-center">Sistemas Distribuidos • Usa tu app SmartPass</p>
          <div className="bg-white p-10 rounded-[3rem] shadow-[0_0_80px_rgba(16,185,129,0.4)]">
            <QrCode className="w-80 h-80 sm:w-96 sm:h-96 text-gray-900" strokeWidth={1} />
          </div>
        </div>
      )}

      {/* Scanner Modal (Teacher View) */}
      {showScanner && (
        <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center p-4">
          <div className="w-full max-w-md flex justify-between items-center mb-8 px-4">
            <h3 className="text-white font-bold text-xl">Escanear Carné del Estudiante</h3>
            <button onClick={() => setShowScanner(false)} className="text-white/70 hover:text-white p-2 rounded-full bg-white/10"><X className="w-6 h-6" /></button>
          </div>
          <div className="relative w-full max-w-sm aspect-square border-2 border-white/20 rounded-3xl overflow-hidden flex items-center justify-center bg-gray-900">
            <div className="absolute w-48 h-48 border-2 border-emerald-500 rounded-2xl shadow-[0_0_0_9999px_rgba(0,0,0,0.8)] z-10"></div>
            <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500 shadow-[0_0_15px_#10b981] animate-[scan_2s_ease-in-out_infinite_alternate] z-20"></div>
            <p className="text-white/80 font-medium text-sm absolute bottom-8 z-30">Alinea el código del estudiante en el recuadro</p>
          </div>
        </div>
      )}
    </div>
  );
};

const App = () => {
  const [view, setView] = useState('home');
  const [news, setNews] = useState(initialNews);

  // Router logic to switch between different UAO modules
  const renderView = () => {
    switch (view) {
      case 'home': return <Home news={news} setView={setView} />;
      case 'intranet': return <IntranetCMS news={news} setNews={setNews} setView={setView} />;
      case 'neocampus-student': return <NeoCampusStudent setView={setView} />;
      case 'neocampus-teacher': return <NeoCampusTeacher setView={setView} />;
      case 'smartpass-student': return <SmartPassStudent setView={setView} />;
      case 'smartpass-teacher': return <SmartPassTeacher setView={setView} />;
      default: return <Home news={news} setView={setView} />;
    }
  };

  return (
    <>
      {renderView()}
      
      {/* Dev Tools Panel (Bottom Left) for testing different roles easily */}
      <div className="fixed bottom-4 left-4 z-50 bg-black/80 backdrop-blur-md border border-white/10 p-4 rounded-2xl shadow-2xl text-white w-64 text-sm font-sans transform transition-transform hover:scale-105">
        <h4 className="font-bold text-gray-300 mb-2 flex items-center"><Settings className="w-4 h-4 mr-2"/> Cambiar Interfaz</h4>
        <div className="space-y-1">
          <button onClick={() => setView('home')} className={`w-full text-left px-3 py-2 rounded-lg ${view === 'home' ? 'bg-white/20 font-bold' : 'hover:bg-white/10'}`}>1. Web Principal UAO</button>
          <button onClick={() => setView('intranet')} className={`w-full text-left px-3 py-2 rounded-lg ${view === 'intranet' ? 'bg-white/20 font-bold' : 'hover:bg-white/10'}`}>2. CMS Noticias (Admin)</button>
          <button onClick={() => setView('neocampus-student')} className={`w-full text-left px-3 py-2 rounded-lg ${view === 'neocampus-student' ? 'bg-white/20 font-bold' : 'hover:bg-white/10'}`}>3. NeoCampus (Alumno)</button>
          <button onClick={() => setView('neocampus-teacher')} className={`w-full text-left px-3 py-2 rounded-lg ${view === 'neocampus-teacher' ? 'bg-white/20 font-bold' : 'hover:bg-white/10'}`}>4. NeoCampus (Profe)</button>
          <button onClick={() => setView('smartpass-student')} className={`w-full text-left px-3 py-2 rounded-lg ${view === 'smartpass-student' ? 'bg-white/20 font-bold' : 'hover:bg-white/10'}`}>5. SmartPass (Alumno)</button>
          <button onClick={() => setView('smartpass-teacher')} className={`w-full text-left px-3 py-2 rounded-lg ${view === 'smartpass-teacher' ? 'bg-white/20 font-bold' : 'hover:bg-white/10'}`}>6. SmartPass (Profe)</button>
        </div>
      </div>
    </>
  );
};

export default App;
