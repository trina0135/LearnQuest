import { Plus, GraduationCap } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

function TeacherClasses() {
  const [turmas, setTurmas] = useState([
    {
      id: "historia-a",
      curso: "Humanities",
      ano: "12º",
      turma: "B",
      disciplina: "History A",
    },
    {
      id: "matematica-a",
      curso: "Science and Technology",
      ano: "11º",
      turma: "A",
      disciplina: "Mathematics A",
    },
  ]);

  const [showModal, setShowModal] = useState(false);

  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [studentsInput, setStudentsInput] = useState("");
  const [copyLink, setCopyLink] = useState(false);

  const courseSubjects = {
    "Science and Technology": [
      "Portuguese",
      "Physical Education",
      "Foreign Language I or II",
      "Philosophy",
      "Mathematics A",
      "Physics and Chemistry A",
      "Biology and Geology A",
      "Descriptive Geometry A",
    ],
    Humanities: [
      "Portuguese",
      "Physical Education",
      "Foreign Language I or II",
      "Philosophy",
      "History A",
      "Geography A",
      "Mathematics Applied to Social Sciences",
      "Foreign Language II or III",
    ],
    Economics: [
      "Portuguese",
      "Physical Education",
      "Foreign Language I or II",
      "Philosophy",
      "Mathematics A",
      "Economics A",
      "Geography A",
      "History B",
    ],
    Arts: [
      "Portuguese",
      "Physical Education",
      "Foreign Language I or II",
      "Philosophy",
      "Drawing A",
      "Descriptive Geometry A",
      "Mathematics B",
      "History and Culture of the Arts",
    ],
  };

  const toggleModal = () => setShowModal(!showModal);

  const handleCreateClass = () => {
    if (!selectedCourse || !selectedYear || !selectedClass || !selectedSubject)
      return;

    const novaTurma = {
      id:
        selectedSubject
          .toLowerCase()
          .replace(/\s+/g, "-")
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "") +
        "-" +
        Date.now(),
      curso: selectedCourse,
      ano: selectedYear,
      turma: selectedClass,
      disciplina: selectedSubject,
    };

    setTurmas([...turmas, novaTurma]);
    setSelectedCourse("");
    setSelectedYear("");
    setSelectedClass("");
    setSelectedSubject("");
    setStudentsInput("");
    setCopyLink(false);
    setShowModal(false);
  };

  const turmasOrdenadas = [...turmas].sort((a, b) =>
    a.disciplina.localeCompare(b.disciplina)
  );

  return (
    <>
      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="bg-white rounded-lg p-6 w-[40%] text-black shadow-lg">
            <h2 className="text-2xl font-bold mb-6">New Class</h2>

            <div className="grid grid-cols-2 gap-4 mb-6">
              {/* Curso */}
              <div>
                <label className="block text-sm font-medium mb-1">Course</label>
                <select
                  className="w-full border rounded px-2 py-1"
                  value={selectedCourse}
                  onChange={(e) => {
                    setSelectedCourse(e.target.value);
                    setSelectedSubject("");
                  }}
                >
                  <option value="">...</option>
                  {Object.keys(courseSubjects).map((curso) => (
                    <option key={curso} value={curso}>
                      {curso}
                    </option>
                  ))}
                </select>
              </div>

              {/* Ano */}
              <div>
                <label className="block text-sm font-medium mb-1">Year</label>
                <select
                  className="w-full border rounded px-2 py-1"
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                >
                  <option value="">...</option>
                  <option>10º</option>
                  <option>11º</option>
                  <option>12º</option>
                </select>
              </div>

              {/* Turma */}
              <div>
                <label className="block text-sm font-medium mb-1">Class</label>
                <select
                  className="w-full border rounded px-2 py-1"
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                >
                  <option value="">...</option>
                  <option>A</option>
                  <option>B</option>
                  <option>C</option>
                </select>
              </div>

              {/* Disciplina */}
              <div>
                <label className="block text-sm font-medium mb-1">
                  Subject
                </label>
                <select
                  className="w-full border rounded px-2 py-1"
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  disabled={!selectedCourse}
                >
                  <option value="">...</option>
                  {selectedCourse &&
                    courseSubjects[selectedCourse].map((disciplina) => (
                      <option key={disciplina} value={disciplina}>
                        {disciplina}
                      </option>
                    ))}
                </select>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">
                Add Students
              </label>
              <input
                type="text"
                value={studentsInput}
                onChange={(e) => setStudentsInput(e.target.value)}
                placeholder="name@email.com"
                className="w-full border rounded px-2 py-1"
              />
            </div>

            {/* Copiar link */}
            <div className="flex items-center mb-6">
              <input
                type="checkbox"
                id="copyLink"
                className="mr-2"
                checked={copyLink}
                onChange={() => setCopyLink(!copyLink)}
              />
              <label htmlFor="copyLink">Copy link</label>
            </div>

            {/* Botões */}
            <div className="flex justify-end gap-2">
              <button
                className="px-4 py-2 bg-gray-300 rounded hover:bg-red-400"
                onClick={toggleModal}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-gray-300 rounded hover:bg-green-500"
                onClick={handleCreateClass}
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Página Principal */}
      <div className="text-white ml-3 p-15">
        {/* Título */}
        <div className="mb-6">
          <h1 className="text-4xl font-semibold -mt-15 text-slate-800 mb-2">
            Classes
          </h1>
          <div className="h-px bg-slate-400 w-full"></div>
        </div>

        {/* Lista de turmas + botão adicionar */}
        <div className="flex flex-wrap gap-20 items-center">
          {turmasOrdenadas.map((t, index) => (
            <Link
              key={index}
              to={`/academic/teacher/discipline/${t.id}`}
              className="w-65 h-40 bg-slate-700 rounded-3xl flex flex-col items-center justify-center hover:scale-105 transition no-underline text-white"
            >
              <GraduationCap className="w-12 h-12 mb-2" />
              <p className="text-lg font-bold">{t.disciplina}</p>
              <p className="text-sm">
                {t.ano}
                {t.turma}
              </p>
              <p className="text-xs">{t.curso}</p>
            </Link>
          ))}

          {/* Botão de adicionar turma */}
          <button
            onClick={toggleModal}
            className="w-20 h-20 bg-slate-500 hover:bg-slate-400 rounded-full flex items-center justify-center shadow-md hover:scale-105 transition"
          >
            <Plus className="w-6 h-6" />
          </button>
        </div>
      </div>
    </>
  );
}

export default TeacherClasses;
