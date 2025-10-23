import React from 'react';
import ReactDOM from 'react-dom/client';

const e = React.createElement;

// From constants.tsx
const LEADERSHIP_STANDARDS = [
  { id: 'lt1', title: 'Continuous Growth and Leadership Excellence' },
  { id: 'lt2', title: 'Leading for Learning and Managing Change' },
  { id: 'lt3', title: 'Engaging Families and Communities' },
  { id: 'lt4', title: 'Shaping a Safe, Inclusive and Positive Learning Environment' },
  { id: 'lt5', title: 'Building the Leadership Potential of Others' },
  { id: 'lt6', title: 'Demonstrating Professionalism' },
  { id: 'lt7', title: 'Promoting Health and Well-being' },
  { id: 'lt8', title: 'Managing School Operations and Resources' },
];

const DETERMINANTS = [
  { id: 'ebdm', title: 'Evidence-Based Decision Making (EBDM)' },
  { id: 'ole', title: 'Optimal Learning Environments (OLE)' },
  { id: 'ce', title: 'Collective Efficacy (CE)' },
  { id: 'ie', title: 'Instructional Efficacy (IE)' },
  { id: 'ci', title: 'Curriculum Implementation (CI)' },
  { id: 'hwb', title: 'Health and Well-being (HWB)' },
  { id: 'efc', title: 'Engaging Families and Communities (EFC)' },
];

const SOURCE_LINKS = {
  standards: 'https://www.gov.nl.ca/education/files/Standards-of-Practice-final-Sept-2020.pdf',
  determinants: 'https://www.gov.nl.ca/education/k12/development/',
};

// From components/icons.tsx
const PlusIcon = ({ className }) => e('svg', { xmlns: "http://www.w3.org/2000/svg", className, fill: "none", viewBox: "0 0 24 24", stroke: "currentColor" }, e('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M12 4v16m8-8H4" }));
const TrashIcon = ({ className }) => e('svg', { xmlns: "http://www.w3.org/2000/svg", className, fill: "none", viewBox: "0 0 24 24", stroke: "currentColor" }, e('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" }));
const EditIcon = ({ className }) => e('svg', { xmlns: "http://www.w3.org/2000/svg", className, fill: "none", viewBox: "0 0 24 24", stroke: "currentColor" }, e('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" }));
const ExternalLinkIcon = ({ className }) => e('svg', { xmlns: "http://www.w3.org/2000/svg", className, fill: "none", viewBox: "0 0 24 24", stroke: "currentColor" }, e('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" }));
const ShareIcon = ({ className }) => e('svg', { xmlns: "http://www.w3.org/2000/svg", className, fill: "none", viewBox: "0 0 24 24", stroke: "currentColor" }, e('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" }));

// From components/ReferenceSidebar.tsx
const ReferenceSidebar = () => {
  return e('aside', { className: "w-full lg:w-80 xl:w-96 flex-shrink-0 lg:sticky lg:top-8 lg:self-start" },
    e('div', { className: "space-y-8" },
      e('div', null,
        e('h2', { className: "text-xl font-bold text-slate-800 mb-3 flex items-center" },
          'Leadership Standards',
          e('a', { href: SOURCE_LINKS.standards, target: "_blank", rel: "noopener noreferrer", className: "ml-2 text-indigo-500 hover:text-indigo-700" },
            e(ExternalLinkIcon, { className: "w-5 h-5" })
          )
        ),
        e('ul', { className: "space-y-2" },
          LEADERSHIP_STANDARDS.map(standard => e('li', { key: standard.id, className: "text-sm text-slate-600 bg-white p-2 rounded-md shadow-sm" },
            e('span', { className: "font-semibold text-slate-700" }, `${standard.id.toUpperCase()}:`), ` ${standard.title}`
          ))
        )
      ),
      e('div', null,
        e('h2', { className: "text-xl font-bold text-slate-800 mb-3 flex items-center" },
          'Determinants of Impact',
          e('a', { href: SOURCE_LINKS.determinants, target: "_blank", rel: "noopener noreferrer", className: "ml-2 text-indigo-500 hover:text-indigo-700" },
            e(ExternalLinkIcon, { className: "w-5 h-5" })
          )
        ),
        e('ul', { className: "space-y-2" },
          DETERMINANTS.map(determinant => e('li', { key: determinant.id, className: "text-sm text-slate-600 bg-white p-2 rounded-md shadow-sm" },
            determinant.title
          ))
        )
      )
    )
  );
};

// From components/ProjectCard.tsx
const ProjectCard = ({ project, onEdit, onDelete }) => {
  const statusColors = {
    'Not Started': 'bg-slate-200 text-slate-800',
    'In Progress': 'bg-yellow-100 text-yellow-800',
    'Completed': 'bg-green-100 text-green-800',
  };

  return e('div', { className: "bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 project-card-printable" },
    e('div', { className: "flex justify-between items-start mb-4" },
      e('h3', { className: "text-2xl font-bold text-slate-800" }, project.name),
      e('div', { className: "flex space-x-2 flex-shrink-0 no-print" },
        e('button', { onClick: () => onEdit(project), className: "text-slate-400 hover:text-indigo-600 transition-colors" }, e(EditIcon, { className: "w-6 h-6" })),
        e('button', { onClick: () => onDelete(project.id), className: "text-slate-400 hover:text-red-600 transition-colors" }, e(TrashIcon, { className: "w-6 h-6" }))
      )
    ),
    e('div', { className: "space-y-6" },
      e('div', null,
        e('h4', { className: "font-semibold text-slate-600 mb-1" }, "Scope"),
        e('p', { className: "text-slate-500 whitespace-pre-wrap" }, project.scope)
      ),
      e('div', { className: "grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4" },
        e('div', null,
          e('h4', { className: "font-semibold text-slate-600 mb-1" }, "Start Date"),
          e('p', { className: "text-slate-500" }, project.startDate || 'Not set')
        ),
        e('div', null,
          e('h4', { className: "font-semibold text-slate-600 mb-1" }, "Est. Completion Date"),
          e('p', { className: "text-slate-500" }, project.completionDate || 'Not set')
        )
      ),
      e('div', null,
        e('h4', { className: "font-semibold text-slate-600 mb-1" }, "Responsible"),
        e('p', { className: "text-slate-500" }, project.responsible)
      ),
      e('div', null,
        e('h4', { className: "font-semibold text-slate-600 mb-2" }, "Tasks"),
        project.tasks.length > 0 ?
          e('ul', { className: "space-y-3" },
            project.tasks.map((task, index) => e('li', { key: index, className: "p-3 bg-slate-50 rounded-md border border-slate-200" },
              e('div', { className: "flex justify-between items-start gap-2" },
                e('p', { className: "text-slate-700 flex-grow" }, task.description),
                e('span', { className: `text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap ${statusColors[task.status]}` }, task.status)
              ),
              e('p', { className: "text-sm text-slate-500 mt-1" }, "Assigned to: ", e('span', { className: "font-medium" }, task.assignedTo))
            ))
          ) :
          e('p', { className: "text-slate-400 italic" }, "No tasks defined.")
      ),
      e('div', null,
        e('h4', { className: "font-semibold text-slate-600 mb-1" }, "Required Resources"),
        e('p', { className: "text-slate-500 whitespace-pre-wrap" }, project.resources || 'None specified')
      ),
      e('div', null,
        e('h4', { className: "font-semibold text-slate-600 mb-1" }, "Professional Learning"),
        e('p', { className: "text-slate-500 whitespace-pre-wrap" }, project.professionalLearning || 'None specified')
      ),
      e('div', null,
        e('h4', { className: "font-semibold text-slate-600 mb-2" }, "Leadership Standards"),
        e('div', { className: "flex flex-wrap gap-2" },
          project.standards.map(standard => e('span', { key: standard, className: "bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-0.5 rounded-full" }, standard))
        )
      ),
      e('div', null,
        e('h4', { className: "font-semibold text-slate-600 mb-2" }, "Determinants Impacted"),
        e('div', { className: "flex flex-wrap gap-2" },
          project.determinants.map(determinant => e('span', { key: determinant, className: "bg-emerald-100 text-emerald-800 text-xs font-medium px-2.5 py-0.5 rounded-full" }, determinant))
        )
      )
    )
  );
};

// From components/ProjectList.tsx
const ProjectList = ({ projects, onEdit, onDelete }) => {
  if (projects.length === 0) {
    return e('div', { className: "text-center py-20 bg-white rounded-lg shadow-md" },
      e('h3', { className: "text-xl font-semibold text-slate-700" }, "No projects yet."),
      e('p', { className: "text-slate-500 mt-2" }, 'Click "Add New Project" to get started!')
    );
  }

  return e('div', { className: "space-y-8" },
    projects.map(project => e(ProjectCard, { key: project.id, project, onEdit, onDelete }))
  );
};

// From components/ProjectForm.tsx
const ProjectForm = ({ project, onSubmit, onCancel }) => {
  const [name, setName] = React.useState('');
  const [scope, setScope] = React.useState('');
  const [responsible, setResponsible] = React.useState('');
  const [startDate, setStartDate] = React.useState('');
  const [completionDate, setCompletionDate] = React.useState('');
  const [resources, setResources] = React.useState('');
  const [professionalLearning, setProfessionalLearning] = React.useState('');
  const [tasks, setTasks] = React.useState([]);
  const [currentTask, setCurrentTask] = React.useState({ description: '', assignedTo: '' });
  const [standards, setStandards] = React.useState([]);
  const [determinants, setDeterminants] = React.useState([]);

  const clearForm = () => {
    setName(''); setScope(''); setResponsible(''); setStartDate(''); setCompletionDate('');
    setResources(''); setProfessionalLearning(''); setTasks([]); setStandards([]); setDeterminants([]);
    setCurrentTask({ description: '', assignedTo: '' });
  };

  React.useEffect(() => {
    if (project) {
      setName(project.name); setScope(project.scope); setResponsible(project.responsible);
      setStartDate(project.startDate); setCompletionDate(project.completionDate);
      setResources(project.resources); setProfessionalLearning(project.professionalLearning);
      setTasks(project.tasks); setStandards(project.standards); setDeterminants(project.determinants);
    } else {
      clearForm();
    }
  }, [project]);

  const handleAddTask = () => {
    if (currentTask.description.trim() && currentTask.assignedTo.trim()) {
      const newTask = { ...currentTask, status: 'Not Started' };
      setTasks([...tasks, newTask]);
      setCurrentTask({ description: '', assignedTo: '' });
    }
  };

  const handleUpdateTask = (index, newStatus) => {
    const newTasks = [...tasks];
    newTasks[index].status = newStatus;
    setTasks(newTasks);
  };
  
  const handleRemoveTask = (indexToRemove) => {
    setTasks(tasks.filter((_, index) => index !== indexToRemove));
  };
  
  const handleCheckboxChange = (value, list, setter) => {
    if (list.includes(value)) {
      setter(list.filter(item => item !== value));
    } else {
      setter([...list, value]);
    }
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name) return;
    onSubmit({ id: project?.id, name, scope, responsible, startDate, completionDate, tasks, resources, professionalLearning, standards, determinants });
  };

  return e('form', { onSubmit: handleSubmit, className: "bg-white p-8 rounded-xl shadow-lg space-y-8" },
    e('h2', { className: "text-3xl font-bold text-slate-800" }, project ? 'Edit Project' : 'Create New Project'),
    // Basic Info
    e('div', { className: "space-y-6" },
      e('div', null,
        e('label', { htmlFor: "name", className: "block text-sm font-medium text-slate-700 mb-1" }, "Project Name"),
        e('input', { type: "text", id: "name", value: name, onChange: e => setName(e.target.value), className: "w-full border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500", required: true })
      ),
      e('div', null,
        e('label', { htmlFor: "scope", className: "block text-sm font-medium text-slate-700 mb-1" }, "Scope"),
        e('textarea', { id: "scope", value: scope, onChange: e => setScope(e.target.value), rows: 4, className: "w-full border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" })
      ),
      e('div', { className: "grid grid-cols-1 md:grid-cols-2 gap-6" },
        e('div', null,
          e('label', { htmlFor: "startDate", className: "block text-sm font-medium text-slate-700 mb-1" }, "Start Date"),
          e('input', { type: "date", id: "startDate", value: startDate, onChange: e => setStartDate(e.target.value), className: "w-full border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" })
        ),
        e('div', null,
          e('label', { htmlFor: "completionDate", className: "block text-sm font-medium text-slate-700 mb-1" }, "Est. Completion Date"),
          e('input', { type: "date", id: "completionDate", value: completionDate, onChange: e => setCompletionDate(e.target.value), className: "w-full border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" })
        )
      ),
      e('div', null,
        e('label', { htmlFor: "responsible", className: "block text-sm font-medium text-slate-700 mb-1" }, "Responsible Parties"),
        e('input', { type: "text", id: "responsible", value: responsible, onChange: e => setResponsible(e.target.value), className: "w-full border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" })
      )
    ),
    // Tasks
    e('div', null,
      e('label', { className: "block text-sm font-medium text-slate-700 mb-1" }, "Tasks"),
      e('div', { className: "space-y-2 mb-3" },
        tasks.map((task, index) => e('div', { key: index, className: "grid grid-cols-12 gap-2 items-center bg-slate-50 p-2 rounded border" },
          e('p', { className: "col-span-12 sm:col-span-5 text-slate-800 break-words" }, task.description),
          e('p', { className: "col-span-6 sm:col-span-3 text-slate-600 text-sm truncate" }, `Assigned: ${task.assignedTo}`),
          e('div', { className: "col-span-6 sm:col-span-3" },
            e('select', { value: task.status, onChange: e => handleUpdateTask(index, e.target.value), className: "w-full border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 text-sm p-2" },
              e('option', null, "Not Started"),
              e('option', null, "In Progress"),
              e('option', null, "Completed")
            )
          ),
          e('div', { className: "col-span-12 sm:col-span-1 flex justify-end" },
            e('button', { type: "button", onClick: () => handleRemoveTask(index), className: "text-slate-400 hover:text-red-500" }, e(TrashIcon, { className: "w-5 h-5" }))
          )
        ))
      ),
      e('div', { className: "grid grid-cols-12 gap-2" },
        e('input', { type: "text", value: currentTask.description, onChange: e => setCurrentTask({ ...currentTask, description: e.target.value }), placeholder: "Add a new task...", className: "col-span-12 sm:col-span-6 border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" }),
        e('input', { type: "text", value: currentTask.assignedTo, onChange: e => setCurrentTask({ ...currentTask, assignedTo: e.target.value }), onKeyDown: e => e.key === 'Enter' && (e.preventDefault(), handleAddTask()), placeholder: "Assign to...", className: "col-span-12 sm:col-span-5 border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" }),
        e('button', { type: "button", onClick: handleAddTask, className: "col-span-12 sm:col-span-1 bg-indigo-500 text-white p-2 rounded-md hover:bg-indigo-600 flex items-center justify-center" }, e(PlusIcon, { className: "w-5 h-5" }))
      )
    ),
    // Resources & PL
    e('div', { className: "grid grid-cols-1 md:grid-cols-2 gap-6" },
      e('div', null,
        e('label', { htmlFor: "resources", className: "block text-sm font-medium text-slate-700 mb-1" }, "Required Resources"),
        e('textarea', { id: "resources", value: resources, onChange: e => setResources(e.target.value), rows: 3, className: "w-full border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" })
      ),
      e('div', null,
        e('label', { htmlFor: "professionalLearning", className: "block text-sm font-medium text-slate-700 mb-1" }, "Professional Learning"),
        e('textarea', { id: "professionalLearning", value: professionalLearning, onChange: e => setProfessionalLearning(e.target.value), rows: 3, className: "w-full border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" })
      )
    ),
    // Checkboxes
    e('div', { className: "grid grid-cols-1 md:grid-cols-2 gap-8" },
      e('div', null,
        e('h3', { className: "text-lg font-semibold text-slate-800 mb-3" }, "Leadership Standards"),
        e('div', { className: "space-y-2" },
          LEADERSHIP_STANDARDS.map(s => e('label', { key: s.id, className: "flex items-center" },
            e('input', { type: "checkbox", checked: standards.includes(s.title), onChange: () => handleCheckboxChange(s.title, standards, setStandards), className: "h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" }),
            e('span', { className: "ml-2 text-slate-600" }, s.title)
          ))
        )
      ),
      e('div', null,
        e('h3', { className: "text-lg font-semibold text-slate-800 mb-3" }, "Determinants Impacted"),
        e('div', { className: "space-y-2" },
          DETERMINANTS.map(d => e('label', { key: d.id, className: "flex items-center" },
            e('input', { type: "checkbox", checked: determinants.includes(d.title), onChange: () => handleCheckboxChange(d.title, determinants, setDeterminants), className: "h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500" }),
            e('span', { className: "ml-2 text-slate-600" }, d.title)
          ))
        )
      )
    ),
    // Actions
    e('div', { className: "flex justify-end gap-4 pt-4 border-t border-slate-200" },
      e('button', { type: "button", onClick: onCancel, className: "bg-white py-2 px-4 border border-slate-300 rounded-md shadow-sm text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500" }, "Cancel"),
      e('button', { type: "submit", className: "bg-indigo-600 py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500" }, "Save Project")
    )
  );
};

// From App.tsx
const App = () => {
    const initialProjects = [
        {
            id: 1, name: "Q1 Curriculum Review",
            scope: "Review and update the math curriculum for grades 6-8 to align with new provincial standards. This involves analyzing student performance data, researching new teaching methodologies, and creating updated lesson plans and assessment materials.",
            startDate: "2024-09-03", completionDate: "2024-10-31", responsible: "Math Department Head, Grade 7 Team Lead",
            tasks: [
                { description: "Analyze PMF and assessment data for previous year", assignedTo: "J. Smith", status: 'Completed' },
                { description: "Research alternative curriculum resources", assignedTo: "L. Chan", status: 'In Progress' },
                { description: "Develop draft of updated curriculum maps", assignedTo: "Grade 7 Team", status: 'Not Started' },
                { description: "Present draft to staff for feedback", assignedTo: "Math Dept. Head", status: 'Not Started' }
            ],
            resources: "Access to provincial assessment database, budget for new curriculum materials, release time for teachers.",
            professionalLearning: "Workshop on data-driven instruction, training for new curriculum software.",
            standards: ["Leading for Learning and Managing Change", "Continuous Growth and Leadership Excellence"],
            determinants: ["Evidence-Based Decision Making (EBDM)", "Instructional Efficacy (IE)", "Curriculum Implementation (CI)"]
        },
    ];
    
    const [projects, setProjects] = React.useState(initialProjects);
    const [selectedProject, setSelectedProject] = React.useState(null);
    const [isFormVisible, setIsFormVisible] = React.useState(false);

    const handleAddNew = () => { setSelectedProject(null); setIsFormVisible(true); };
    const handleEdit = (project) => { setSelectedProject(project); setIsFormVisible(true); };
    const handleDelete = (id) => { if(window.confirm('Are you sure you want to delete this project?')) { setProjects(projects.filter(p => p.id !== id)); } };
    const handleSaveProject = (projectData) => {
        if (projectData.id) {
            setProjects(projects.map(p => (p.id === projectData.id ? { ...projectData, id: p.id } : p)));
        } else {
            const newProject = { ...projectData, id: Date.now() };
            setProjects([newProject, ...projects]);
        }
        setIsFormVisible(false);
        setSelectedProject(null);
    };
    const handleCancelForm = () => { setIsFormVisible(false); setSelectedProject(null); };
    const handleShare = () => { window.print(); };

    return e('div', { className: "min-h-screen text-slate-800" },
        e('header', { className: "bg-white shadow-md sticky top-0 z-10" },
            e('div', { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4" },
                e('h1', { className: "text-3xl font-bold text-slate-900" }, "ESMS Distributed Leadership Project Mapping Tool"),
                e('p', { className: "text-slate-500 mt-1" }, "Aligning administrative standards with school development for strategic growth.")
            )
        ),
        e('main', { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" },
            e('div', { className: "flex flex-col lg:flex-row gap-8 lg:gap-12 items-start" },
                e(ReferenceSidebar),
                e('div', { className: "w-full" },
                    isFormVisible ?
                        e(ProjectForm, { project: selectedProject, onSubmit: handleSaveProject, onCancel: handleCancelForm }) :
                        e('div', { className: "printable-container" },
                            e('div', { className: "flex justify-end gap-4 mb-6 no-print" },
                                e('button', { onClick: handleShare, className: "inline-flex items-center gap-2 bg-white text-slate-700 font-semibold py-2 px-4 rounded-lg shadow-md border border-slate-300 hover:bg-slate-50 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500" },
                                    e(ShareIcon, { className: "w-5 h-5" }), " Share Projects"
                                ),
                                e('button', { onClick: handleAddNew, className: "inline-flex items-center gap-2 bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500" },
                                    e(PlusIcon, { className: "w-5 h-5" }), " Add New Project"
                                )
                            ),
                            e(ProjectList, { projects: projects, onEdit: handleEdit, onDelete: handleDelete })
                        )
                )
            )
        )
    );
};

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(e(React.StrictMode, null, e(App)));